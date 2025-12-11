import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "ar" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations: Record<Language, Record<string, string>> = {
  ar: {
    // Navigation
    "nav.services": "الخدمات",
    "nav.howItWorks": "كيف يعمل",
    "nav.useCases": "حالات الاستخدام",
    "nav.contact": "تواصل معنا",
    "nav.login": "تسجيل الدخول",
    
    // Hero
    "hero.badge": "الآن مع تكامل Instagram API",
    "hero.title1": "روبوتات ذكية",
    "hero.title2": "وردود تلقائية",
    "hero.description": "أتمتة محادثات العملاء على مدار الساعة. أنشئ تدفقات ذكية لواتساب وماسنجر وانستغرام لتوسيع أعمالك دون زيادة فريق العمل.",
    "hero.requestDemo": "اطلب عرض توضيحي",
    "hero.viewIntegration": "عرض التكامل",
    
    // Dashboard Preview
    "preview.dashboard": "لوحة التحكم",
    "preview.analytics": "التحليلات",
    "preview.flowBuilder": "منشئ التدفقات",
    "preview.settings": "الإعدادات",
    "preview.userMessage1": "مرحباً، أريد معرفة المزيد عن أسعاركم؟",
    "preview.botReply": "أهلاً! لدينا باقات مخصصة تبدأ من 29$/شهر. هل تريد مشاهدة المقارنة؟",
    "preview.userMessage2": "نعم، أرني الباقة المؤسسية.",
    
    // Services
    "services.title": "مجموعة أتمتة قوية",
    "services.description": "كل ما تحتاجه لأتمتة التفاعلات عبر أشهر منصات المراسلة.",
    "services.whatsapp.title": "روبوت واتساب",
    "services.whatsapp.description": "تكامل رسمي مع API للشركات المعتمدة. التعامل مع تذاكر الدعم والطلبات تلقائياً على أكثر تطبيق استخداماً في العالم.",
    "services.messenger.title": "ماسنجر وانستغرام",
    "services.messenger.description": "حوّل التعليقات إلى رسائل مباشرة. الرد التلقائي على القصص والمنشورات لزيادة التفاعل وجذب العملاء المحتملين فوراً.",
    "services.flows.title": "تدفقات الرد التلقائي",
    "services.flows.description": "منشئ بصري بالسحب والإفلات لإنشاء شجرات محادثة معقدة. تأهيل العملاء المحتملين قبل وصولهم لوكيل بشري.",
    "services.integrations.title": "تكاملات وواجهات برمجية مخصصة",
    "services.integrations.description": "ربط الروبوت الخاص بك بنظام CRM أو متجر Shopify أو قاعدة بيانات مخصصة. إرسال البيانات في الوقت الفعلي وتشغيل الإجراءات بناءً على إدخال المستخدم عبر webhooks.",
    "services.webhooksReady": "جاهز للـ WEBHOOKS",
    
    // How it Works
    "howItWorks.title": "من الإعداد إلى الأتمتة",
    "howItWorks.description": "أطلق أول روبوت في دقائق، وليس أشهر.",
    "howItWorks.step1.title": "1. الإعداد",
    "howItWorks.step1.description": "حدد المشغلات والكلمات المفتاحية. اختر منصتك (واتساب، انستغرام، ماسنجر).",
    "howItWorks.step2.title": "2. الربط",
    "howItWorks.step2.description": "ربط حساباتك التجارية بشكل آمن باستخدام Meta Cloud APIs الرسمية.",
    "howItWorks.step3.title": "3. الأتمتة",
    "howItWorks.step3.description": "فعّل التدفق. شاهد رقيب يتعامل مع العملاء بينما أنت نائم.",
    
    // Use Cases
    "useCases.title": "مصمم للشركات الطموحة",
    "useCases.description": "سواء كنت رائد أعمال منفرد أو وكالة متنامية، رقيب يتكيف مع احتياجات حجم تواصلك.",
    "useCases.small.title": "الشركات الصغيرة",
    "useCases.small.description": "لا تفوت أي عميل محتمل. الرد التلقائي على الأسئلة الشائعة حول الساعات والموقع والخدمات الأساسية.",
    "useCases.ecommerce.title": "التجارة الإلكترونية",
    "useCases.ecommerce.description": "تتبع الطلبات، استعادة السلات المهجورة، وتوصيات المنتجات عبر الدردشة.",
    "useCases.agencies.title": "الوكالات",
    "useCases.agencies.description": "إدارة عملاء متعددين من لوحة تحكم واحدة. حلول White-label متاحة.",
    "useCases.stats.availability": "التوفر",
    "useCases.stats.conversion": "معدل التحويل",
    "useCases.stats.response": "استجابة أسرع",
    "useCases.stats.satisfaction": "رضا العملاء",
    
    // Testimonial
    "testimonial.quote": "رقيب غيّر طريقة تفاعلنا مع العملاء المحتملين. إعداده كان مباشراً، والنتائج فورية. الآن لدينا 70% رسائل أقل تحتاج اهتماماً يدوياً.",
    "testimonial.author": "أحمد الفارس",
    "testimonial.role": "مسؤول العمليات، متجر الريادة",
    
    // Contact
    "contact.title": "ابدأ اليوم",
    "contact.description": "انضم إلى المئات من الشركات التي تعمل على أتمتة الاتصال باستخدام رقيب.",
    "contact.getStarted": "ابدأ الآن",
    
    // Footer
    "footer.product": "المنتج",
    "footer.resources": "الموارد",
    "footer.company": "الشركة",
    "footer.overview": "نظرة عامة",
    "footer.features": "المميزات",
    "footer.pricing": "الأسعار",
    "footer.docs": "التوثيق",
    "footer.blog": "المدونة",
    "footer.support": "الدعم",
    "footer.about": "عن رقيب",
    "footer.careers": "الوظائف",
    "footer.privacy": "الخصوصية",
    "footer.copyright": "© 2024 رقيب. جميع الحقوق محفوظة.",
  },
  en: {
    // Navigation
    "nav.services": "Services",
    "nav.howItWorks": "How it Works",
    "nav.useCases": "Use Cases",
    "nav.contact": "Contact Sales",
    "nav.login": "Login",
    
    // Hero
    "hero.badge": "Now integrating with Instagram API",
    "hero.title1": "Smart Chatbots &",
    "hero.title2": "Auto Replies",
    "hero.description": "Automate customer conversations 24/7. Build intelligent flows for WhatsApp, Messenger, and Instagram that scale your business without increasing headcount.",
    "hero.requestDemo": "Request a Demo",
    "hero.viewIntegration": "View Integration",
    
    // Dashboard Preview
    "preview.dashboard": "Dashboard",
    "preview.analytics": "Analytics",
    "preview.flowBuilder": "Flow Builder",
    "preview.settings": "Settings",
    "preview.userMessage1": "Hi, I'd like to know about your pricing?",
    "preview.botReply": "Hello! We have tailored plans starting from $29/mo. Would you like to see a comparison?",
    "preview.userMessage2": "Yes, show me the enterprise plan.",
    
    // Services
    "services.title": "Powerful Automation Suite",
    "services.description": "Everything you need to automate interactions across the most popular messaging platforms.",
    "services.whatsapp.title": "WhatsApp Chatbot",
    "services.whatsapp.description": "Official API integration for verified businesses. Handle support tickets and orders automatically on the world's most used app.",
    "services.messenger.title": "Messenger & Instagram",
    "services.messenger.description": "Turn comments into DMs. Auto-reply to stories and posts to increase engagement and capture leads instantly.",
    "services.flows.title": "Auto Reply Flows",
    "services.flows.description": "Visual drag-and-drop builder to create complex conversation trees. Qualify leads before they reach a human agent.",
    "services.integrations.title": "Custom Integrations & APIs",
    "services.integrations.description": "Connect your chatbot to your CRM, Shopify store, or custom database. Push data in real-time and trigger actions based on user input via webhooks.",
    "services.webhooksReady": "WEBHOOKS READY",
    
    // How it Works
    "howItWorks.title": "From Setup to Automation",
    "howItWorks.description": "Launch your first bot in minutes, not months.",
    "howItWorks.step1.title": "1. Set Up",
    "howItWorks.step1.description": "Define your triggers and keywords. Choose your platform (WhatsApp, IG, Messenger).",
    "howItWorks.step2.title": "2. Connect",
    "howItWorks.step2.description": "Link your business accounts securely using official Meta Cloud APIs.",
    "howItWorks.step3.title": "3. Automate",
    "howItWorks.step3.description": "Activate the flow. Watch Raqib handle customers while you sleep.",
    
    // Use Cases
    "useCases.title": "Built for growth-focused businesses",
    "useCases.description": "Whether you are a solo entrepreneur or a scaling agency, Raqib adapts to your communication volume needs.",
    "useCases.small.title": "Small Businesses",
    "useCases.small.description": "Never miss a lead. Auto-reply to FAQs about hours, location, and basic services.",
    "useCases.ecommerce.title": "E-commerce",
    "useCases.ecommerce.description": "Order tracking, abandoned cart recovery, and product recommendations via chat.",
    "useCases.agencies.title": "Agencies",
    "useCases.agencies.description": "Manage multiple clients from a single dashboard. White-label solutions available.",
    "useCases.stats.availability": "Availability",
    "useCases.stats.conversion": "Conversion Rate",
    "useCases.stats.response": "Faster Response",
    "useCases.stats.satisfaction": "Customer Satisfaction",
    
    // Testimonial
    "testimonial.quote": "Raqib changed the way we engage with potential customers. Setup was straightforward, and the results were immediate. We now have 70% fewer messages needing manual attention.",
    "testimonial.author": "Ahmed Al-Faris",
    "testimonial.role": "Head of Operations, Al-Riyadah Store",
    
    // Contact
    "contact.title": "Start Today",
    "contact.description": "Join hundreds of businesses automating communication with Raqib.",
    "contact.getStarted": "Get Started",
    
    // Footer
    "footer.product": "Product",
    "footer.resources": "Resources",
    "footer.company": "Company",
    "footer.overview": "Overview",
    "footer.features": "Features",
    "footer.pricing": "Pricing",
    "footer.docs": "Documentation",
    "footer.blog": "Blog",
    "footer.support": "Support",
    "footer.about": "About Raqib",
    "footer.careers": "Careers",
    "footer.privacy": "Privacy",
    "footer.copyright": "© 2024 Raqib. All rights reserved.",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("raqib-language");
    return (saved as Language) || "ar";
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("raqib-language", lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const isRTL = language === "ar";

  useEffect(() => {
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language, isRTL]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
