import { Button } from "@/components/ui/button";
import { MessageCircle, Zap, BarChart3, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10 px-4 mx-auto">
        <div className="text-center max-w-4xl mx-auto space-y-8">
          {/* Logo/Brand */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary-hover rounded-2xl flex items-center justify-center shadow-primary">
                <MessageCircle className="w-10 h-10 text-white" strokeWidth={2.5} />
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full" />
              </div>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            <span className="bg-gradient-to-l from-primary via-primary to-accent bg-clip-text text-transparent">
              رقيب
            </span>
            <br />
            <span className="text-foreground text-4xl md:text-5xl">
              أتمتة محادثات واتساب بالذكاء الاصطناعي
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            منصة عربية متكاملة لإدارة محادثات واتساب بذكاء، تسجيل العملاء، وتصميم سيناريوهات مخصصة بدون كود
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button 
              size="lg"
              className="bg-gradient-to-l from-primary to-primary-hover hover:shadow-primary text-lg px-8 py-6 rounded-xl font-semibold transition-all hover:scale-105"
              onClick={() => navigate('/login')}
            >
              ابدأ تجربتك الآن
              <Zap className="mr-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 rounded-xl font-semibold border-2 hover:bg-primary/5"
              onClick={() => navigate('/login')}
            >
              تسجيل الدخول
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-16 max-w-5xl mx-auto">
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <MessageCircle className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">روبوت ذكي</h3>
              <p className="text-muted-foreground">
                تواصل تلقائي مع العملاء على مدار الساعة بذكاء اصطناعي متطور
              </p>
            </div>

            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Users className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2">CRM متكامل</h3>
              <p className="text-muted-foreground">
                تسجيل وإدارة بيانات العملاء بشكل منظم ومركزي
              </p>
            </div>

            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">تحليلات دقيقة</h3>
              <p className="text-muted-foreground">
                تتبع الأداء واتخذ قرارات مبنية على بيانات حقيقية
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;