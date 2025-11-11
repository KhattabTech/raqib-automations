import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, MessageSquare, Users, TrendingUp, LogOut, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
const Dashboard = () => {
  const navigate = useNavigate();
  const {
    toast
  } = useToast();
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [instanceName, setInstanceName] = useState("");
  const [instances, setInstances] = useState<any[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  useEffect(() => {
    checkUser();
    loadInstances();

    // Auto-refresh instances every 10 seconds
    const interval = setInterval(loadInstances, 10000);
    return () => clearInterval(interval);
  }, []);
  const checkUser = async () => {
    const {
      data: {
        session
      }
    } = await supabase.auth.getSession();
    if (!session) {
      navigate("/login");
    }
    setLoading(false);
  };
  const loadInstances = async () => {
    const {
      data,
      error
    } = await supabase.from("instances").select("*").order("created_at", {
      ascending: false
    });
    if (error) {
      console.error("Error loading instances:", error);
    } else {
      setInstances(data || []);
    }
  };
  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };
  const handleCreateInstance = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!instanceName.trim()) {
      toast({
        title: "خطأ",
        description: "الرجاء إدخال اسم للـ instance",
        variant: "destructive"
      });
      return;
    }
    setCreating(true);
    try {
      const {
        data: {
          session
        }
      } = await supabase.auth.getSession();
      if (!session) {
        throw new Error("Not authenticated");
      }
      const response = await supabase.functions.invoke("create-instance", {
        body: {
          instance_name: instanceName
        },
        headers: {
          Authorization: `Bearer ${session.access_token}`
        }
      });
      if (response.error) {
        throw response.error;
      }
      toast({
        title: "تم إنشاء Instance بنجاح",
        description: "تم إنشاء instance جديد وربطه بـ n8n و Evolution API"
      });
      setInstanceName("");
      setDialogOpen(false);
      loadInstances();
    } catch (error: any) {
      console.error("Error creating instance:", error);
      toast({
        title: "خطأ في إنشاء Instance",
        description: error.message || "حدث خطأ أثناء إنشاء instance",
        variant: "destructive"
      });
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteInstance = async (instanceKey: string, e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (!confirm("هل أنت متأكد من حذف هذا Instance؟")) {
      return;
    }

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        throw new Error("Not authenticated");
      }

      const response = await supabase.functions.invoke("delete-instance", {
        body: { instance_key: instanceKey },
        headers: { Authorization: `Bearer ${session.access_token}` }
      });

      if (response.error) {
        throw response.error;
      }

      toast({
        title: "تم الحذف بنجاح",
        description: "تم حذف Instance"
      });

      loadInstances();
    } catch (error: any) {
      console.error("Error deleting instance:", error);
      toast({
        title: "خطأ في الحذف",
        description: error.message || "حدث خطأ أثناء حذف instance",
        variant: "destructive"
      });
    }
  };
  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">جاري التحميل...</p>
        </div>
      </div>;
  }
  return <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-primary/5" dir="rtl">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-hover rounded-xl flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold">رقيب</h1>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="ml-2 h-4 w-4" />
            تسجيل الخروج
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-primary/10 to-primary/5">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">إجمالي الـمسخدمين</CardTitle>
              <MessageSquare className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{instances.length}</div>
              <p className="text-xs text-muted-foreground mt-1">عدد الـ مستخدمين النشطة</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-accent/10 to-accent/5">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">الرسائل اليوم</CardTitle>
              <TrendingUp className="h-5 w-5 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">0</div>
              <p className="text-xs text-muted-foreground mt-1">
                إجمالي الرسائل المُرسلة اليوم
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-primary/10 to-primary/5">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">العملاء</CardTitle>
              <Users className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">0</div>
              <p className="text-xs text-muted-foreground mt-1">
                إجمالي العملاء المسجلين
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Create Instance Card */}
        <Card className="border-0 shadow-xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">إدارة المستخدمين

              </CardTitle>
                <CardDescription className="text-base mt-2">أنشئ مستخدم جديد للبدء في إدارة محادثات واتساب</CardDescription>
              </div>
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="lg" className="bg-gradient-to-l from-primary to-primary-hover hover:shadow-primary">إنشاء مستخدم جديد<Plus className="ml-2 h-5 w-5" />
                    إنشاء Instance جديد
                  </Button>
                </DialogTrigger>
                <DialogContent dir="rtl">
                  <DialogHeader>
                    <DialogTitle className="text-2xl">إنشاء Instance جديد</DialogTitle>
                    <DialogDescription className="text-base">
                      أدخل اسماً مميزاً للـ instance الجديد
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleCreateInstance} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="instance-name" className="text-base">اسم Instance</Label>
                      <Input id="instance-name" placeholder="مثال: متجر الإلكترونيات" value={instanceName} onChange={e => setInstanceName(e.target.value)} className="text-base" dir="rtl" />
                    </div>
                    <Button type="submit" className="w-full bg-gradient-to-l from-primary to-primary-hover" disabled={creating}>
                      {creating ? "جاري الإنشاء..." : "إنشاء"}
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            {instances.length === 0 ? <div className="text-center py-12">
                <MessageSquare className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg text-muted-foreground">
                  لا توجد instances بعد. ابدأ بإنشاء أول instance!
                </p>
              </div> : <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {instances.map(instance => <Card key={instance.id} className="border-2 hover:shadow-lg transition-all cursor-pointer" onClick={() => navigate(`/instance/${instance.instance_key}`)}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{instance.instance_name}</CardTitle>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                          onClick={(e) => handleDeleteInstance(instance.instance_key, e)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <CardDescription className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${instance.status === "connected" ? "bg-green-500" : instance.status === "connecting" ? "bg-yellow-500" : "bg-gray-500"}`}></span>
                        {instance.status === "connected" ? "متصل" : instance.status === "connecting" ? "يتصل..." : "في الانتظار"}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="text-sm space-y-2">
                        <p className="text-muted-foreground truncate">
                          <span className="font-semibold">ID Key:</span> {instance.instance_key}
                        </p>
                        <Button variant="outline" size="sm" className="w-full mt-2" onClick={e => {
                    e.stopPropagation();
                    navigate(`/instance/${instance.instance_key}`);
                  }}>
                          عرض التفاصيل
                        </Button>
                      </div>
                    </CardContent>
                  </Card>)}
              </div>}
          </CardContent>
        </Card>
      </div>
    </div>;
};
export default Dashboard;