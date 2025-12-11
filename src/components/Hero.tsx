import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight, Settings2, Link, Zap, Workflow, Instagram, Cpu, Check, Quote, Send, Menu, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageToggle } from "@/components/LanguageToggle";
import logo from "@/assets/logo.png";

const Hero = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, isRTL } = useLanguage();

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 glass-panel">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <img src={logo} alt="Raqib Logo" className="w-8 h-8 rounded" />
            <span className="text-secondary-foreground font-medium tracking-tight text-lg">{isRTL ? "رقيب" : "RAQIB"}</span>
          </a>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#services" className="hover:text-primary transition-colors">{t("nav.services")}</a>
            <a href="#how-it-works" className="hover:text-primary transition-colors">{t("nav.howItWorks")}</a>
            <a href="#use-cases" className="hover:text-primary transition-colors">{t("nav.useCases")}</a>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <LanguageToggle />
            <Button 
              variant="outline" 
              className="text-xs font-semibold uppercase tracking-wider border-border hover:border-primary hover:text-primary"
              onClick={() => navigate('/login')}
            >
              {t("nav.contact")}
            </Button>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden flex items-center gap-2">
            <LanguageToggle />
            <button className="text-secondary-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-card px-6 py-4 space-y-4">
            <a href="#services" className="block hover:text-primary transition-colors">{t("nav.services")}</a>
            <a href="#how-it-works" className="block hover:text-primary transition-colors">{t("nav.howItWorks")}</a>
            <a href="#use-cases" className="block hover:text-primary transition-colors">{t("nav.useCases")}</a>
            <Button onClick={() => navigate('/login')} className="w-full">{t("nav.contact")}</Button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Background Gradient Orb */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-border text-xs font-medium text-primary mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            {t("hero.badge")}
          </div>
          
          <h1 className="text-5xl md:text-7xl font-semibold text-secondary-foreground tracking-tight leading-[1.1] mb-6">
            {t("hero.title1")} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-foreground via-foreground to-muted-foreground">{t("hero.title2")}</span>
          </h1>
          
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            {t("hero.description")}
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <Button 
              size="lg"
              className="w-full md:w-auto px-8 py-6 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors group"
              onClick={() => navigate('/login')}
            >
              {t("hero.requestDemo")}
              <ArrowIcon className={`h-4 w-4 ${isRTL ? 'mr-2' : 'ml-2'} group-hover:${isRTL ? '-translate-x-1' : 'translate-x-1'} transition-transform`} />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="w-full md:w-auto px-8 py-6 border-border hover:bg-secondary transition-colors"
              onClick={() => {
                document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {t("hero.viewIntegration")}
            </Button>
          </div>

          {/* Dashboard Preview */}
          <div className="mt-20 relative mx-auto max-w-5xl rounded-xl border border-border bg-secondary/50 backdrop-blur shadow-2xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/90 z-10 pointer-events-none" />
            <div className="p-2 border-b border-border flex items-center gap-2 bg-secondary">
              <div className={`flex gap-1.5 ${isRTL ? 'mr-2' : 'ml-2'}`}>
                <div className="w-2.5 h-2.5 rounded-full bg-muted" />
                <div className="w-2.5 h-2.5 rounded-full bg-muted" />
                <div className="w-2.5 h-2.5 rounded-full bg-muted" />
              </div>
            </div>
            <div className={`grid grid-cols-12 h-[400px] ${isRTL ? 'text-right' : 'text-left'} text-xs font-mono`}>
              {/* Sidebar */}
              <div className={`col-span-3 border-border p-4 space-y-4 hidden md:block ${isRTL ? 'border-l' : 'border-r'}`}>
                <div className="text-primary">{t("preview.dashboard")}</div>
                <div className="text-muted-foreground">{t("preview.analytics")}</div>
                <div className="text-muted-foreground">{t("preview.flowBuilder")}</div>
                <div className="text-muted-foreground">{t("preview.settings")}</div>
              </div>
              {/* Chat Area */}
              <div className="col-span-12 md:col-span-9 p-6 relative">
                <div className="space-y-4 max-w-md mx-auto mt-10">
                  <div className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground text-xs">User</div>
                    <div className={`bg-muted p-3 text-foreground ${isRTL ? 'rounded-tl-lg rounded-bl-lg rounded-br-lg' : 'rounded-tr-lg rounded-br-lg rounded-bl-lg'}`}>
                      {t("preview.userMessage1")}
                    </div>
                  </div>
                  <div className={`flex items-start gap-3 ${isRTL ? '' : 'flex-row-reverse'}`}>
                    <img src={logo} alt="Raqib" className="w-8 h-8 rounded-full" />
                    <div className={`bg-primary/10 border border-primary/20 p-3 text-primary ${isRTL ? 'rounded-tr-lg rounded-br-lg rounded-bl-lg' : 'rounded-tl-lg rounded-bl-lg rounded-br-lg'}`}>
                      {t("preview.botReply")}
                    </div>
                  </div>
                  <div className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground text-xs">User</div>
                    <div className={`bg-muted p-3 text-foreground ${isRTL ? 'rounded-tl-lg rounded-bl-lg rounded-br-lg' : 'rounded-tr-lg rounded-br-lg rounded-bl-lg'}`}>
                      {t("preview.userMessage2")}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold text-secondary-foreground tracking-tight mb-4">{t("services.title")}</h2>
            <p className="text-muted-foreground max-w-xl font-light">{t("services.description")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="group p-8 rounded-2xl bg-secondary/30 border border-border hover:border-primary/40 hover:bg-secondary/50 transition-all duration-300 relative overflow-hidden">
              <div className={`absolute top-0 ${isRTL ? 'left-0' : 'right-0'} p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}>
                <ArrowIcon className="text-primary transform group-hover:rotate-45 transition-transform duration-500 w-6 h-6" />
              </div>
              <MessageCircle className="text-primary mb-6 w-8 h-8" strokeWidth={1.5} />
              <h3 className="text-xl font-medium text-secondary-foreground mb-2">{t("services.whatsapp.title")}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{t("services.whatsapp.description")}</p>
            </div>

            {/* Card 2 */}
            <div className="group p-8 rounded-2xl bg-secondary/30 border border-border hover:border-primary/40 hover:bg-secondary/50 transition-all duration-300">
              <Instagram className="text-primary mb-6 w-8 h-8" strokeWidth={1.5} />
              <h3 className="text-xl font-medium text-secondary-foreground mb-2">{t("services.messenger.title")}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{t("services.messenger.description")}</p>
            </div>

            {/* Card 3 */}
            <div className="group p-8 rounded-2xl bg-secondary/30 border border-border hover:border-primary/40 hover:bg-secondary/50 transition-all duration-300">
              <Workflow className="text-primary mb-6 w-8 h-8" strokeWidth={1.5} />
              <h3 className="text-xl font-medium text-secondary-foreground mb-2">{t("services.flows.title")}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{t("services.flows.description")}</p>
            </div>

            {/* Card 4 (Full Width) */}
            <div className="group p-8 rounded-2xl bg-secondary/30 border border-border hover:border-primary/40 hover:bg-secondary/50 transition-all duration-300 lg:col-span-3 flex flex-col md:flex-row items-start md:items-center gap-6">
              <div>
                <Cpu className="text-primary mb-4 md:mb-0 w-8 h-8" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-medium text-secondary-foreground mb-2">{t("services.integrations.title")}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">{t("services.integrations.description")}</p>
              </div>
              <div className="hidden md:block">
                <span className="text-xs font-mono text-primary border border-primary/30 bg-primary/5 px-3 py-1 rounded">{t("services.webhooksReady")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-24 relative overflow-hidden">
        {/* Decoration */}
        <div className={`absolute ${isRTL ? 'left-0' : 'right-0'} top-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -z-10`} />

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold text-secondary-foreground tracking-tight mb-4">{t("howItWorks.title")}</h2>
            <p className="text-muted-foreground">{t("howItWorks.description")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-[1px] bg-gradient-to-r from-border via-primary/50 to-border z-0 border-t border-dashed border-muted" />

            {/* Step 1 */}
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-background border border-border flex items-center justify-center mb-6 shadow-lg shadow-background group hover:border-primary transition-colors">
                <Settings2 className="text-secondary-foreground group-hover:text-primary transition-colors w-8 h-8" />
              </div>
              <h4 className="text-lg font-medium text-secondary-foreground mb-2">{t("howItWorks.step1.title")}</h4>
              <p className="text-sm text-muted-foreground">{t("howItWorks.step1.description")}</p>
            </div>

            {/* Step 2 */}
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-background border border-border flex items-center justify-center mb-6 shadow-lg shadow-background group hover:border-primary transition-colors">
                <Link className="text-secondary-foreground group-hover:text-primary transition-colors w-8 h-8" />
              </div>
              <h4 className="text-lg font-medium text-secondary-foreground mb-2">{t("howItWorks.step2.title")}</h4>
              <p className="text-sm text-muted-foreground">{t("howItWorks.step2.description")}</p>
            </div>

            {/* Step 3 */}
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-background border border-border flex items-center justify-center mb-6 shadow-lg shadow-background group hover:border-primary transition-colors">
                <Zap className="text-secondary-foreground group-hover:text-primary transition-colors w-8 h-8" />
              </div>
              <h4 className="text-lg font-medium text-secondary-foreground mb-2">{t("howItWorks.step3.title")}</h4>
              <p className="text-sm text-muted-foreground">{t("howItWorks.step3.description")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section id="use-cases" className="py-24 bg-secondary/20 border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold text-secondary-foreground tracking-tight mb-6">{t("useCases.title")}</h2>
              <p className="text-muted-foreground mb-8 font-light leading-relaxed">
                {t("useCases.description")}
              </p>
              
              <ul className="space-y-6">
                <li className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse text-right' : ''}`}>
                  <div className="mt-1 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Check className="text-primary w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-secondary-foreground font-medium">{t("useCases.small.title")}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{t("useCases.small.description")}</p>
                  </div>
                </li>
                <li className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse text-right' : ''}`}>
                  <div className="mt-1 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Check className="text-primary w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-secondary-foreground font-medium">{t("useCases.ecommerce.title")}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{t("useCases.ecommerce.description")}</p>
                  </div>
                </li>
                <li className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse text-right' : ''}`}>
                  <div className="mt-1 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Check className="text-primary w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-secondary-foreground font-medium">{t("useCases.agencies.title")}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{t("useCases.agencies.description")}</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 translate-y-8">
                <div className="bg-background p-6 rounded-xl border border-border shadow-xl">
                  <div className="text-primary text-4xl font-bold tracking-tighter mb-2">24/7</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">{t("useCases.stats.availability")}</div>
                </div>
                <div className="bg-background p-6 rounded-xl border border-border shadow-xl">
                  <div className="text-secondary-foreground text-4xl font-bold tracking-tighter mb-2">3x</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">{t("useCases.stats.conversion")}</div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-background p-6 rounded-xl border border-border shadow-xl">
                  <div className="text-secondary-foreground text-4xl font-bold tracking-tighter mb-2">90%</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">{t("useCases.stats.response")}</div>
                </div>
                <div className="bg-background p-6 rounded-xl border border-border shadow-xl">
                  <div className="text-primary text-4xl font-bold tracking-tighter mb-2">95%</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">{t("useCases.stats.satisfaction")}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Quote className="text-primary mx-auto mb-8 w-12 h-12 opacity-50" />
          <blockquote className="text-2xl md:text-3xl font-light text-secondary-foreground leading-relaxed mb-8">
            "{t("testimonial.quote")}"
          </blockquote>
          <div>
            <p className="font-medium text-secondary-foreground">{t("testimonial.author")}</p>
            <p className="text-sm text-muted-foreground">{t("testimonial.role")}</p>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 border-t border-border">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-secondary-foreground tracking-tight mb-4">{t("contact.title")}</h2>
          <p className="text-muted-foreground mb-8">{t("contact.description")}</p>
          <Button 
            size="lg"
            className="px-10 py-6 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors group"
            onClick={() => navigate('/login')}
          >
            {t("contact.getStarted")}
            <Send className={`h-4 w-4 ${isRTL ? 'mr-2' : 'ml-2'} group-hover:${isRTL ? '-translate-x-1' : 'translate-x-1'} transition-transform`} />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-border bg-secondary/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <div>
              <a href="#" className="flex items-center gap-2 mb-6 group">
                <img src={logo} alt="Raqib Logo" className="w-8 h-8 rounded" />
                <span className="text-secondary-foreground font-medium">{isRTL ? "رقيب" : "RAQIB"}</span>
              </a>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-[180px]">
                {isRTL ? "منصة عربية لأتمتة المحادثات الذكية." : "An Arabic platform for smart conversation automation."}
              </p>
            </div>
            
            <div>
              <h4 className="text-secondary-foreground font-medium text-sm mb-4">{t("footer.product")}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">{t("footer.overview")}</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">{t("footer.features")}</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">{t("footer.pricing")}</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-secondary-foreground font-medium text-sm mb-4">{t("footer.resources")}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">{t("footer.docs")}</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">{t("footer.blog")}</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">{t("footer.support")}</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-secondary-foreground font-medium text-sm mb-4">{t("footer.company")}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">{t("footer.about")}</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">{t("footer.careers")}</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">{t("footer.privacy")}</a></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">{t("footer.copyright")}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Hero;
