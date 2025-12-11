import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight, Settings2, Link, Zap, Workflow, Instagram, Cpu, Check, Quote, Send, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Hero = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 glass-panel">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-primary-foreground font-semibold tracking-tighter group-hover:shadow-neon transition-shadow duration-300">
              R
            </div>
            <span className="text-secondary-foreground font-medium tracking-tight text-lg">RAQIB TECH</span>
          </a>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#services" className="hover:text-primary transition-colors">Services</a>
            <a href="#how-it-works" className="hover:text-primary transition-colors">How it Works</a>
            <a href="#use-cases" className="hover:text-primary transition-colors">Use Cases</a>
          </div>

          <Button 
            variant="outline" 
            className="hidden md:inline-flex text-xs font-semibold uppercase tracking-wider border-border hover:border-primary hover:text-primary"
            onClick={() => navigate('/login')}
          >
            Contact Sales
          </Button>

          {/* Mobile Menu Icon */}
          <button className="md:hidden text-secondary-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-card px-6 py-4 space-y-4">
            <a href="#services" className="block hover:text-primary transition-colors">Services</a>
            <a href="#how-it-works" className="block hover:text-primary transition-colors">How it Works</a>
            <a href="#use-cases" className="block hover:text-primary transition-colors">Use Cases</a>
            <Button onClick={() => navigate('/login')} className="w-full">Contact Sales</Button>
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
            Now integrating with Instagram API
          </div>
          
          <h1 className="text-5xl md:text-7xl font-semibold text-secondary-foreground tracking-tight leading-[1.1] mb-6">
            Smart Chatbots & <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-foreground via-foreground to-muted-foreground">Auto Replies</span>
          </h1>
          
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Automate customer conversations 24/7. Build intelligent flows for WhatsApp, Messenger, and Instagram that scale your business without increasing headcount.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <Button 
              size="lg"
              className="w-full md:w-auto px-8 py-6 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors group"
              onClick={() => navigate('/login')}
            >
              Request a Demo
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="w-full md:w-auto px-8 py-6 border-border hover:bg-secondary transition-colors"
              onClick={() => {
                document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              View Integration
            </Button>
          </div>

          {/* Dashboard Preview */}
          <div className="mt-20 relative mx-auto max-w-5xl rounded-xl border border-border bg-secondary/50 backdrop-blur shadow-2xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/90 z-10 pointer-events-none" />
            <div className="p-2 border-b border-border flex items-center gap-2 bg-secondary">
              <div className="flex gap-1.5 ml-2">
                <div className="w-2.5 h-2.5 rounded-full bg-muted" />
                <div className="w-2.5 h-2.5 rounded-full bg-muted" />
                <div className="w-2.5 h-2.5 rounded-full bg-muted" />
              </div>
            </div>
            <div className="grid grid-cols-12 h-[400px] text-left text-xs font-mono">
              {/* Sidebar */}
              <div className="col-span-3 border-r border-border p-4 space-y-4 hidden md:block">
                <div className="text-primary">Dashboard</div>
                <div className="text-muted-foreground">Analytics</div>
                <div className="text-muted-foreground">Flow Builder</div>
                <div className="text-muted-foreground">Settings</div>
              </div>
              {/* Chat Area */}
              <div className="col-span-12 md:col-span-9 p-6 relative">
                <div className="space-y-4 max-w-md mx-auto mt-10">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground text-xs">User</div>
                    <div className="bg-muted p-3 rounded-tr-lg rounded-br-lg rounded-bl-lg text-foreground">
                      Hi, I'd like to know about your pricing?
                    </div>
                  </div>
                  <div className="flex items-start gap-3 flex-row-reverse">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-xs">R</div>
                    <div className="bg-primary/10 border border-primary/20 p-3 rounded-tl-lg rounded-bl-lg rounded-br-lg text-primary">
                      Hello! We have tailored plans starting from $29/mo. Would you like to see a comparison?
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground text-xs">User</div>
                    <div className="bg-muted p-3 rounded-tr-lg rounded-br-lg rounded-bl-lg text-foreground">
                      Yes, show me the enterprise plan.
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
            <h2 className="text-3xl md:text-4xl font-semibold text-secondary-foreground tracking-tight mb-4">Powerful Automation Suite</h2>
            <p className="text-muted-foreground max-w-xl font-light">Everything you need to automate interactions across the most popular messaging platforms.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="group p-8 rounded-2xl bg-secondary/30 border border-border hover:border-primary/40 hover:bg-secondary/50 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <ArrowRight className="text-primary transform group-hover:rotate-45 transition-transform duration-500 w-6 h-6" />
              </div>
              <MessageCircle className="text-primary mb-6 w-8 h-8" strokeWidth={1.5} />
              <h3 className="text-xl font-medium text-secondary-foreground mb-2">WhatsApp Chatbot</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Official API integration for verified businesses. Handle support tickets and orders automatically on the world's most used app.</p>
            </div>

            {/* Card 2 */}
            <div className="group p-8 rounded-2xl bg-secondary/30 border border-border hover:border-primary/40 hover:bg-secondary/50 transition-all duration-300">
              <Instagram className="text-primary mb-6 w-8 h-8" strokeWidth={1.5} />
              <h3 className="text-xl font-medium text-secondary-foreground mb-2">Messenger & Instagram</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Turn comments into DMs. Auto-reply to stories and posts to increase engagement and capture leads instantly.</p>
            </div>

            {/* Card 3 */}
            <div className="group p-8 rounded-2xl bg-secondary/30 border border-border hover:border-primary/40 hover:bg-secondary/50 transition-all duration-300">
              <Workflow className="text-primary mb-6 w-8 h-8" strokeWidth={1.5} />
              <h3 className="text-xl font-medium text-secondary-foreground mb-2">Auto Reply Flows</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Visual drag-and-drop builder to create complex conversation trees. Qualify leads before they reach a human agent.</p>
            </div>

            {/* Card 4 (Full Width) */}
            <div className="group p-8 rounded-2xl bg-secondary/30 border border-border hover:border-primary/40 hover:bg-secondary/50 transition-all duration-300 lg:col-span-3 flex flex-col md:flex-row items-start md:items-center gap-6">
              <div>
                <Cpu className="text-primary mb-4 md:mb-0 w-8 h-8" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-medium text-secondary-foreground mb-2">Custom Integrations & APIs</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">Connect your chatbot to your CRM, Shopify store, or custom database. Push data in real-time and trigger actions based on user input via webhooks.</p>
              </div>
              <div className="hidden md:block">
                <span className="text-xs font-mono text-primary border border-primary/30 bg-primary/5 px-3 py-1 rounded">WEBHOOKS READY</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-24 relative overflow-hidden">
        {/* Decoration */}
        <div className="absolute right-0 top-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -z-10" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold text-secondary-foreground tracking-tight mb-4">From Setup to Automation</h2>
            <p className="text-muted-foreground">Launch your first bot in minutes, not months.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-[1px] bg-gradient-to-r from-border via-primary/50 to-border z-0 border-t border-dashed border-muted" />

            {/* Step 1 */}
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-background border border-border flex items-center justify-center mb-6 shadow-lg shadow-background group hover:border-primary transition-colors">
                <Settings2 className="text-secondary-foreground group-hover:text-primary transition-colors w-8 h-8" />
              </div>
              <h4 className="text-lg font-medium text-secondary-foreground mb-2">1. Set Up</h4>
              <p className="text-sm text-muted-foreground">Define your triggers and keywords. Choose your platform (WhatsApp, IG, Messenger).</p>
            </div>

            {/* Step 2 */}
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-background border border-border flex items-center justify-center mb-6 shadow-lg shadow-background group hover:border-primary transition-colors">
                <Link className="text-secondary-foreground group-hover:text-primary transition-colors w-8 h-8" />
              </div>
              <h4 className="text-lg font-medium text-secondary-foreground mb-2">2. Connect</h4>
              <p className="text-sm text-muted-foreground">Link your business accounts securely using official Meta Cloud APIs.</p>
            </div>

            {/* Step 3 */}
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-background border border-border flex items-center justify-center mb-6 shadow-lg shadow-background group hover:border-primary transition-colors">
                <Zap className="text-secondary-foreground group-hover:text-primary transition-colors w-8 h-8" />
              </div>
              <h4 className="text-lg font-medium text-secondary-foreground mb-2">3. Automate</h4>
              <p className="text-sm text-muted-foreground">Activate the flow. Watch Raqib Tech handle customers while you sleep.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section id="use-cases" className="py-24 bg-secondary/20 border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold text-secondary-foreground tracking-tight mb-6">Built for growth-focused businesses</h2>
              <p className="text-muted-foreground mb-8 font-light leading-relaxed">
                Whether you are a solo entrepreneur or a scaling agency, Raqib Tech adapts to your communication volume needs.
              </p>
              
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="mt-1 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Check className="text-primary w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-secondary-foreground font-medium">Small Businesses</h4>
                    <p className="text-sm text-muted-foreground mt-1">Never miss a lead. Auto-reply to FAQs about hours, location, and basic services.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="mt-1 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Check className="text-primary w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-secondary-foreground font-medium">E-commerce</h4>
                    <p className="text-sm text-muted-foreground mt-1">Order tracking, abandoned cart recovery, and product recommendations via chat.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="mt-1 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Check className="text-primary w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-secondary-foreground font-medium">Agencies</h4>
                    <p className="text-sm text-muted-foreground mt-1">Manage multiple clients from a single dashboard. White-label solutions available.</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 translate-y-8">
                <div className="bg-background p-6 rounded-xl border border-border shadow-xl">
                  <div className="text-primary text-4xl font-bold tracking-tighter mb-2">24/7</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">Availability</div>
                </div>
                <div className="bg-background p-6 rounded-xl border border-border shadow-xl">
                  <div className="text-secondary-foreground text-4xl font-bold tracking-tighter mb-2">3x</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">Conversion Rate</div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-background p-6 rounded-xl border border-border shadow-xl">
                  <div className="text-secondary-foreground text-4xl font-bold tracking-tighter mb-2">90%</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">Faster Response</div>
                </div>
                <div className="bg-secondary p-6 rounded-xl border border-border shadow-xl flex items-center justify-center">
                  <div className="text-primary w-12 h-12 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
                      <path d="M3 3v18h18" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M18 9l-5 5-3-3-4 4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Quote className="text-primary mx-auto mb-6 w-8 h-8" />
          <blockquote className="text-xl md:text-2xl font-light text-secondary-foreground leading-relaxed mb-8">
            "Raqib Tech transformed how we handle Instagram DMs. We went from manually replying to 50 messages a day to automating 500+. The ROI was instant."
          </blockquote>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center text-xs font-bold text-secondary-foreground">SK</div>
            <div className="text-left">
              <div className="text-secondary-foreground text-sm font-medium">Sarah Klein</div>
              <div className="text-muted-foreground text-xs">Marketing Director, Nova Retail</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative">
        <div className="absolute inset-0 bg-secondary/20" />
        <div className="max-w-xl mx-auto px-6 relative z-10">
          <div className="bg-background border border-border rounded-2xl p-8 md:p-12 shadow-2xl">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-semibold text-secondary-foreground tracking-tight mb-2">Get Started</h2>
              <p className="text-muted-foreground text-sm">Fill out the form below to request a demo or consult with our automation experts.</p>
            </div>

            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-secondary border border-border rounded p-3 text-secondary-foreground text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" 
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Business Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-secondary border border-border rounded p-3 text-secondary-foreground text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" 
                    placeholder="Company Ltd"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">WhatsApp Number</label>
                <input 
                  type="tel" 
                  className="w-full bg-secondary border border-border rounded p-3 text-secondary-foreground text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" 
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Platform of Interest</label>
                <div className="grid grid-cols-3 gap-2">
                  <button type="button" className="border border-border bg-secondary rounded py-2 text-sm text-muted-foreground hover:text-secondary-foreground hover:border-primary focus:bg-primary focus:text-primary-foreground transition-colors">WhatsApp</button>
                  <button type="button" className="border border-border bg-secondary rounded py-2 text-sm text-muted-foreground hover:text-secondary-foreground hover:border-primary focus:bg-primary focus:text-primary-foreground transition-colors">Instagram</button>
                  <button type="button" className="border border-border bg-secondary rounded py-2 text-sm text-muted-foreground hover:text-secondary-foreground hover:border-primary focus:bg-primary focus:text-primary-foreground transition-colors">Messenger</button>
                </div>
              </div>

              <div className="pt-4">
                <Button type="submit" className="w-full bg-primary text-primary-foreground font-semibold py-3.5 hover:bg-primary/90 transition-colors group">
                  Submit Request
                  <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground text-center mt-4">No credit card required for demo request.</p>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <div className="mb-8 md:mb-0">
              <a href="#" className="flex items-center gap-2 group mb-4">
                <div className="w-6 h-6 rounded bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold group-hover:shadow-neon transition-shadow duration-300">
                  R
                </div>
                <span className="text-secondary-foreground font-medium tracking-tight">RAQIB TECH</span>
              </a>
              <p className="text-muted-foreground text-sm max-w-xs">Futuristic automation solutions for modern communication channels.</p>
            </div>
            <div className="flex gap-6">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground">
            <p>© 2024 Raqib Tech. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-secondary-foreground transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-secondary-foreground transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Hero;
