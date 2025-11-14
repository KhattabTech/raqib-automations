import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Power, PowerOff, RefreshCw, QrCode, MessageSquare, Play, Pause } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const InstanceDetails = () => {
  const { instanceKey } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [instance, setInstance] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [controlling, setControlling] = useState(false);
  const [qrDialogOpen, setQrDialogOpen] = useState(false);
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [fetchingQr, setFetchingQr] = useState(false);
  const [webhookEnabled, setWebhookEnabled] = useState(true);

  useEffect(() => {
    loadInstance();
    const interval = setInterval(loadInstance, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, [instanceKey]);

  useEffect(() => {
    // Check connection status from Evolution API
    const checkConnectionStatus = async () => {
      if (!instance || instance.status === "connected") return;
      
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) return;

        const response = await supabase.functions.invoke("fetch-qrcode", {
          body: { instance_key: instanceKey },
          headers: { Authorization: `Bearer ${session.access_token}` }
        });

        if (response.data?.data?.instance?.state === "open") {
          // Update status to connected
          await supabase
            .from("instances")
            .update({ status: "connected" })
            .eq("instance_key", instanceKey);
          
          loadInstance();
        }
      } catch (error) {
        console.error("Error checking connection:", error);
      }
    };

    if (instance?.status !== "connected") {
      const statusInterval = setInterval(checkConnectionStatus, 3000);
      return () => clearInterval(statusInterval);
    }
  }, [instance, instanceKey]);

  const loadInstance = async () => {
    try {
      const { data, error } = await supabase
        .from("instances")
        .select("*")
        .eq("instance_key", instanceKey)
        .single();

      if (error) throw error;
      setInstance(data);
    } catch (error: any) {
      console.error("Error loading instance:", error);
      toast({
        title: "خطأ في تحميل البيانات",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleControl = async (action: 'start' | 'stop' | 'restart') => {
    setControlling(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error("Not authenticated");

      const response = await supabase.functions.invoke("control-instance", {
        body: { instance_key: instanceKey, action },
        headers: { Authorization: `Bearer ${session.access_token}` },
      });

      if (response.error) throw response.error;

      const actionMessages: Record<string, string> = {
        start: 'تشغيل',
        stop: 'إيقاف',
        restart: 'إعادة تشغيل',
      };

      toast({
        title: "تم بنجاح",
        description: `تم ${actionMessages[action]} بنجاح`,
      });

      setTimeout(loadInstance, 2000);
    } catch (error: any) {
      console.error("Error controlling instance:", error);
      toast({
        title: "خطأ",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setControlling(false);
    }
  };

  const handleToggleBot = async (enabled: boolean) => {
    setControlling(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error("Not authenticated");

      const response = await supabase.functions.invoke("toggle-bot", {
        body: { instance_key: instanceKey, enabled },
        headers: { Authorization: `Bearer ${session.access_token}` },
      });

      if (response.error) throw response.error;

      setWebhookEnabled(enabled);
      toast({
        title: "تم بنجاح",
        description: enabled ? 'تم تشغيل البوت بنجاح' : 'تم إيقاف البوت بنجاح',
      });
    } catch (error: any) {
      console.error("Error toggling bot:", error);
      toast({
        title: "خطأ",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setControlling(false);
    }
  };

  const handleFetchQr = async () => {
    setFetchingQr(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error("Not authenticated");

      const response = await supabase.functions.invoke("fetch-qrcode", {
        body: { instance_key: instanceKey },
        headers: { Authorization: `Bearer ${session.access_token}` },
      });

      if (response.error) throw response.error;

      if (response.data?.data?.qrcode?.base64) {
        setQrCode(response.data.data.qrcode.base64);
        setQrDialogOpen(true);
      } else if (instance?.qr_code) {
        setQrCode(instance.qr_code);
        setQrDialogOpen(true);
      } else {
        toast({
          title: "لا يوجد QR Code",
          description: "البوت متصل بالفعل أو QR Code غير متوفر",
        });
      }
    } catch (error: any) {
      console.error("Error fetching QR:", error);
      toast({
        title: "خطأ في جلب QR Code",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setFetchingQr(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  if (!instance) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">Instance غير موجود</p>
            <Button onClick={() => navigate("/dashboard")} className="mt-4 w-full">
              العودة للوحة التحكم
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const statusColors = {
    connected: "text-green-500",
    connecting: "text-yellow-500",
    disconnected: "text-red-500",
    pending: "text-gray-500",
  };

  const statusText = {
    connected: "متصل",
    connecting: "يتصل...",
    disconnected: "غير متصل",
    pending: "في الانتظار",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-primary/5" dir="rtl">
      <div className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate("/dashboard")}
          className="mb-6"
        >
          <ArrowLeft className="ml-2 h-4 w-4" />
          العودة للوحة التحكم
        </Button>

        <div className="grid gap-6">
          {/* Instance Info Card */}
          <Card className="border-0 shadow-xl">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-3xl">{instance.instance_name}</CardTitle>
                  <CardDescription className="text-lg mt-2">
                    {instance.instance_key}
                  </CardDescription>
                </div>
                <div className={`text-2xl font-bold ${statusColors[instance.status as keyof typeof statusColors]}`}>
                  {statusText[instance.status as keyof typeof statusText] || instance.status}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Workflow ID</p>
                  <p className="font-mono text-sm">{instance.workflow_id}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">تاريخ الإنشاء</p>
                  <p className="text-sm">{new Date(instance.created_at).toLocaleDateString('ar-EG')}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Control Buttons */}
          <Card className="border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="text-xl">التحكم في Instance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button
                  onClick={() => handleControl('start')}
                  disabled={controlling || instance.status === 'connected'}
                  className="bg-green-600 hover:bg-green-700"
                  size="lg"
                >
                  <Power className="ml-2 h-5 w-5" />
                  تشغيل
                </Button>
                <Button
                  onClick={() => handleControl('stop')}
                  disabled={controlling || instance.status === 'disconnected'}
                  variant="destructive"
                  size="lg"
                >
                  <PowerOff className="ml-2 h-5 w-5" />
                  إيقاف
                </Button>
                <Button
                  onClick={() => handleControl('restart')}
                  disabled={controlling}
                  variant="outline"
                  size="lg"
                >
                  <RefreshCw className="ml-2 h-5 w-5" />
                  إعادة تشغيل
                </Button>
                <Button
                  onClick={handleFetchQr}
                  disabled={fetchingQr}
                  variant="outline"
                  size="lg"
                >
                  <QrCode className="ml-2 h-5 w-5" />
                  {fetchingQr ? "جاري الجلب..." : "QR Code"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Bot Control Buttons */}
          <Card className="border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="text-xl">التحكم في البوت</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <Button
                  onClick={() => handleToggleBot(true)}
                  disabled={controlling || webhookEnabled}
                  className="bg-green-600 hover:bg-green-700"
                  size="lg"
                >
                  <Play className="ml-2 h-5 w-5" />
                  تشغيل البوت
                </Button>
                <Button
                  onClick={() => handleToggleBot(false)}
                  disabled={controlling || !webhookEnabled}
                  variant="destructive"
                  size="lg"
                >
                  <Pause className="ml-2 h-5 w-5" />
                  إيقاف البوت
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Stats Card */}
          <Card className="border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="text-xl">الإحصائيات</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <MessageSquare className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-3xl font-bold">0</p>
                  <p className="text-sm text-muted-foreground">إجمالي الرسائل</p>
                </div>
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <MessageSquare className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-3xl font-bold">0</p>
                  <p className="text-sm text-muted-foreground">المحادثات النشطة</p>
                </div>
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <MessageSquare className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-3xl font-bold">0</p>
                  <p className="text-sm text-muted-foreground">الرسائل اليوم</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* QR Code Dialog */}
      <Dialog open={qrDialogOpen} onOpenChange={setQrDialogOpen}>
        <DialogContent className="sm:max-w-md" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-2xl">مسح QR Code</DialogTitle>
            <DialogDescription className="text-base">
              امسح هذا الرمز باستخدام WhatsApp للربط
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center p-6 bg-white rounded-lg relative">
            {qrCode ? (
              <div className="relative">
                <img src={qrCode} alt="QR Code" className="w-64 h-64" />
                {instance?.status === "connected" && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-white shadow-lg animate-pulse"></div>
                )}
              </div>
            ) : (
              <div className="w-64 h-64 flex items-center justify-center">
                <p className="text-muted-foreground">لا يوجد QR Code</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default InstanceDetails;
