import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";

interface User {
  id: string;
  number: string;
  name: string | null;
  bot_status: string;
  first_message_date: string | null;
  last_message_date: string | null;
  message_count?: number;
}

export default function CRMUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .order('last_message_date', { ascending: false });

      if (error) throw error;

      // Load message counts
      const usersWithCounts = await Promise.all(
        (data || []).map(async (user) => {
          const { count } = await supabase
            .from('messages')
            .select('*', { count: 'exact', head: true })
            .eq('from_number', user.number);

          return { ...user, message_count: count || 0 };
        })
      );

      setUsers(usersWithCounts);
    } catch (error) {
      console.error('Error loading users:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleBotStatus = async (userId: string, currentStatus: string) => {
    try {
      const newStatus = currentStatus === 'active' ? 'paused' : 'active';
      
      const { error } = await supabase
        .from('users')
        .update({ bot_status: newStatus })
        .eq('id', userId);

      if (error) throw error;

      toast({
        title: "تم التحديث",
        description: `تم ${newStatus === 'active' ? 'تفعيل' : 'إيقاف'} البوت بنجاح`,
      });

      loadUsers();
    } catch (error) {
      console.error('Error updating bot status:', error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء التحديث",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return <div className="p-8">جاري التحميل...</div>;
  }

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-3xl font-bold text-foreground">المستخدمين</h1>

      <Card>
        <CardHeader>
          <CardTitle>قائمة المستخدمين</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>الرقم</TableHead>
                <TableHead>الاسم</TableHead>
                <TableHead>حالة البوت</TableHead>
                <TableHead>أول رسالة</TableHead>
                <TableHead>آخر رسالة</TableHead>
                <TableHead>عدد الرسائل</TableHead>
                <TableHead>التحكم</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.number}</TableCell>
                  <TableCell>{user.name || '-'}</TableCell>
                  <TableCell>
                    <Badge variant={user.bot_status === 'active' ? 'default' : 'secondary'}>
                      {user.bot_status === 'active' ? 'نشط' : 'متوقف'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {user.first_message_date 
                      ? new Date(user.first_message_date).toLocaleDateString('ar-EG')
                      : '-'}
                  </TableCell>
                  <TableCell>
                    {user.last_message_date 
                      ? new Date(user.last_message_date).toLocaleDateString('ar-EG')
                      : '-'}
                  </TableCell>
                  <TableCell>{user.message_count}</TableCell>
                  <TableCell>
                    <Button
                      size="sm"
                      variant={user.bot_status === 'active' ? 'destructive' : 'default'}
                      onClick={() => toggleBotStatus(user.id, user.bot_status)}
                    >
                      {user.bot_status === 'active' ? 'إيقاف البوت' : 'تشغيل البوت'}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {users.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              لا يوجد مستخدمين
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
