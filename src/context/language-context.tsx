"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

export type Language = "en" | "ar";

interface LanguageContextType {
  language: Language;
  direction: "ltr" | "rtl";
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LANG_STORAGE_KEY = "preferred_lang";
const LANG_CHANGE_EVENT = "portfolio:language-change";

function subscribeToLanguage(callback: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === LANG_STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener(LANG_CHANGE_EVENT, callback);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(LANG_CHANGE_EVENT, callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getLanguageSnapshot(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
}

function getServerLanguageSnapshot(): Language {
  return "en";
}

const translations = {
  en: {
    // Nav
    "nav.logo": "MM",
    "nav.available": "Available for Work",
    "nav.home": "Home",
    "nav.metrics": "Metrics",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.toggleTheme": "Toggle Theme",
    "nav.toggleLanguage": "العربية",

    // Hero
    "hero.greeting": "Hello, I'm Mohamed Marzouk",
    "hero.roleBadge": "Junior Frontend Engineer",
    "hero.headline": "Frontend Engineer crafting Real-Time, Scalable, and High-Performance Web Applications.",
    "hero.subheadline": "Building dynamic B2B SaaS platforms and real-time interfaces with React, Next.js, and WebSockets.",
    "hero.downloadCv": "Download CV",
    "hero.viewProjects": "View Projects",
    "hero.experienceBadge": "5+ Years of Production Experience",
    "hero.location": "Cairo, Egypt • Remote Worldwide",

    // Metrics
    "metrics.badge": "Measurable Impact",
    "metrics.title": "Engineered for Speed, Scale & Precision",
    "metrics.subtitle": "Proven architectural improvements delivered across production systems and high-throughput platforms.",
    "metrics.item1.value": "+35%",
    "metrics.item1.title": "API Speed",
    "metrics.item1.desc": "Optimized request pipelines, intelligent caching layers, and decoupled edge processing.",
    "metrics.item2.value": "+35%",
    "metrics.item2.title": "Sync Speed",
    "metrics.item2.desc": "Architected low-latency WebSocket protocols and state reconciliation algorithms.",
    "metrics.item3.value": "-20%",
    "metrics.item3.title": "Drop-offs",
    "metrics.item3.desc": "Reduced bounce rates through instant micro-frontends, sub-1s LCP, and friction-free UX.",

    // Skills
    "skills.badge": "Developer Environment",
    "skills.title": "Skills & Tech Stack",
    "skills.subtitle": "Modern frontend architecture powered by TypeScript, Next.js, and real-time state synchronization.",
    "skills.tab1": "tech-stack.json",
    "skills.tab2": "architecture.tsx",
    "skills.tab3": "experience.config.ts",
    "skills.copy": "Copy File",
    "skills.copied": "Copied!",

    // Projects
    "projects.badge": "Selected Works",
    "projects.title": "Featured Projects",
    "projects.subtitle": "Architecting resilient B2B SaaS, real-time community systems, and full-stack commerce platforms.",
    "projects.telnova.title": "TelNova B2B SaaS",
    "projects.telnova.subtitle": "Enterprise Fleet Telemetry & Operations Dashboard",
    "projects.telnova.desc": "High-concurrency B2B platform engineered with dynamic tracking, Strapi headless CMS, and real-time WebSockets for sub-second telemetry visualization.",
    "projects.telnova.tag1": "Dynamic Tracking",
    "projects.telnova.tag2": "Strapi CMS",
    "projects.telnova.tag3": "WebSockets",

    "projects.eshare.title": "Eshare Books",
    "projects.eshare.subtitle": "Real-Time Collaborative Community Marketplace",
    "projects.eshare.desc": "Interactive social library featuring low-latency Socket.io messaging, role-based access control (RBAC), and automated AI content moderation pipelines.",
    "projects.eshare.tag1": "Socket.io",
    "projects.eshare.tag2": "Role-Based Routing",
    "projects.eshare.tag3": "AI Moderation",

    "projects.mern.title": "MERN E-Commerce",
    "projects.mern.subtitle": "Scalable Digital Storefront & Merchant Suite",
    "projects.mern.desc": "End-to-end full stack commerce solution backed by Redux Toolkit for complex cart state, secure PayPal checkout integration, and custom dynamic theming.",
    "projects.mern.tag1": "Redux Toolkit",
    "projects.mern.tag2": "PayPal Integration",
    "projects.mern.tag3": "Theming",

    "projects.liveDemo": "Live Demo",
    "projects.sourceCode": "Source Code",
    "projects.viewDetails": "Explore Project",

    // Contact
    "contact.badge": "Get in Touch",
    "contact.title": "Let's Build Something Exceptional",
    "contact.subtitle": "Have a high-scale product or frontend challenge? Let's discuss how we can create high-impact software together.",
    "contact.name": "Full Name",
    "contact.namePlaceholder": "e.g. Sarah Jenkins",
    "contact.email": "Work Email",
    "contact.emailPlaceholder": "sarah@company.com",
    "contact.message": "Project Details",
    "contact.messagePlaceholder": "Describe your project goals, tech stack, or timeline...",
    "contact.send": "Send Message",
    "contact.sending": "Sending...",
    "contact.success": "Message sent! Thank you, I will respond within 24 hours.",
    "contact.emailDirect": "Email Directly",
    "contact.whatsapp": "WhatsApp",
    "contact.whatsappAction": "Chat on WhatsApp",
    "contact.github": "GitHub Profile",
    "contact.linkedin": "LinkedIn Profile",
    "fab.whatsapp": "Chat on WhatsApp",

    // Footer
    "footer.rights": "© Mohamed Marzouk. Crafted with Next.js, Tailwind CSS & Framer Motion.",
    "footer.backToTop": "Back to top",
  },
  ar: {
    // Nav
    "nav.logo": "MM",
    "nav.available": "متاح للعمل",
    "nav.home": "الرئيسية",
    "nav.metrics": "المؤشرات",
    "nav.skills": "المهارات",
    "nav.projects": "المشاريع",
    "nav.contact": "تواصل معي",
    "nav.toggleTheme": "تبديل المظهر",
    "nav.toggleLanguage": "English",

    // Hero
    "hero.greeting": "مرحباً، أنا محمد مرزوق",
    "hero.roleBadge": "مهندس واجهات أمامية أول",
    "hero.headline": "مهندس واجهات أمامية يصنع تطبيقات ويب فورية، قابلة للتوسع وفائقة الأداء.",
    "hero.subheadline": "بناء منصات B2B SaaS ديناميكية وواجهات تفاعلية لحظية باستخدام React و Next.js و WebSockets.",
    "hero.downloadCv": "تحميل السيرة الذاتية",
    "hero.viewProjects": "عرض المشاريع",
    "hero.experienceBadge": "+5 سنوات من الخبرة في بيئات الإنتاج",
    "hero.location": "القاهرة، مصر • متاح للعمل عن بعد عالمياً",

    // Metrics
    "metrics.badge": "تأثير ملموس ومثبت",
    "metrics.title": "هندسة برمجية للسرعة، الكفاءة والتوسع",
    "metrics.subtitle": "تحسينات معمارية مثبتة على بيئات الإنتاج الفعلية والأنظمة ذات الأحمال العالية.",
    "metrics.item1.value": "+35%",
    "metrics.item1.title": "سرعة استجابة الـ API",
    "metrics.item1.desc": "تحسين مسارات الطلبات، طبقات تخزين مؤقت ذكية ومعالجة موزعة على حواف الشبكة.",
    "metrics.item2.value": "+35%",
    "metrics.item2.title": "سرعة المزامنة اللحظية",
    "metrics.item2.desc": "معمارية بروتوكولات WebSockets منخفضة التأخير وخوارزميات تسوية بيانات فورية.",
    "metrics.item3.value": "-20%",
    "metrics.item3.title": "تقليل معدل الارتداد",
    "metrics.item3.desc": "خفض معدلات المغادرة عبر الانتقال الفوري للواجهات، وتحميل أسرع بزمن LCP أقل من ثانية.",

    // Skills
    "skills.badge": "بيئة التطوير",
    "skills.title": "المهارات والتقنيات الأساسية",
    "skills.subtitle": "معمارية فرونت إند حديثة تعتمد على TypeScript و Next.js والمزامنة الفورية للبيانات.",
    "skills.tab1": "tech-stack.json",
    "skills.tab2": "architecture.tsx",
    "skills.tab3": "experience.config.ts",
    "skills.copy": "نسخ الملف",
    "skills.copied": "تم النسخ!",

    // Projects
    "projects.badge": "أبرز الأعمال",
    "projects.title": "المشاريع المختارة",
    "projects.subtitle": "تطوير منصات B2B SaaS مرنة، وأنظمة مجتمعية تفاعلية، ومتاجر إلكترونية متكاملة.",
    "projects.telnova.title": "منصة TelNova B2B SaaS",
    "projects.telnova.subtitle": "لوحة تحكم وتتبع لحظي لأساطيل الاتصالات المؤسسية",
    "projects.telnova.desc": "منصة مؤسسية ضخمة تدعم التتبع الحي للأساطيل، والتكامل مع Strapi CMS، واستخدام WebSockets لعرض البيانات بأقل من ثانية تأخير.",
    "projects.telnova.tag1": "تتبع ديناميكي",
    "projects.telnova.tag2": "Strapi CMS",
    "projects.telnova.tag3": "WebSockets",

    "projects.eshare.title": "منصة Eshare Books",
    "projects.eshare.subtitle": "سوق ومكتبة تفاعلية للمجتمعات في الوقت الفعلي",
    "projects.eshare.desc": "منصة مجتمعية متقدمة تتضمن مراسلة فورية باستخدام Socket.io، ونظام حماية وتحكم بالصلاحيات حسب الأدوار (RBAC)، وتدقيق محتوى ذكي آلي.",
    "projects.eshare.tag1": "Socket.io",
    "projects.eshare.tag2": "توجيه حسب الأدوار",
    "projects.eshare.tag3": "تدقيق ذكي آلي",

    "projects.mern.title": "متجر MERN E-Commerce",
    "projects.mern.subtitle": "منصة تجارة إلكترونية وإدارة تجار متكاملة",
    "projects.mern.desc": "حل تجارة إلكترونية شامل يعتمد على Redux Toolkit لإدارة سلة المشتريات المعقدة، وبوابة PayPal للدفع، ونظام سمات تفاعلي.",
    "projects.mern.tag1": "Redux Toolkit",
    "projects.mern.tag2": "تكامل PayPal",
    "projects.mern.tag3": "سمات مخصصة",

    "projects.liveDemo": "معاينة حية",
    "projects.sourceCode": "الكود المصدري",
    "projects.viewDetails": "استكشف المشروع",

    // Contact
    "contact.badge": "تواصل معي",
    "contact.title": "لنصنع معاً برمجيات استثنائية",
    "contact.subtitle": "هل تبحث عن مهندس واجهات أمامية أول لبناء منتج ضخم أو حل تحديات معقدة؟ يسعدني التحدث معك.",
    "contact.name": "الاسم الكامل",
    "contact.namePlaceholder": "مثال: أحمد عبد الله",
    "contact.email": "بريد العمل",
    "contact.emailPlaceholder": "ahmed@company.com",
    "contact.message": "تفاصيل المشروع",
    "contact.messagePlaceholder": "أخبرني عن أهداف المشروع، التقنيات المطلوبة، أو الجدول الزمني...",
    "contact.send": "إرسال الرسالة",
    "contact.sending": "جارٍ الإرسال...",
    "contact.success": "تم الإرسال بنجاح! شكراً لك، سأرد عليك خلال 24 ساعة.",
    "contact.emailDirect": "مراسلة مباشرة",
    "contact.whatsapp": "واتساب",
    "contact.whatsappAction": "تواصل عبر واتساب",
    "contact.github": "حساب GitHub",
    "contact.linkedin": "حساب LinkedIn",
    "fab.whatsapp": "تواصل عبر واتساب",

    // Footer
    "footer.rights": "© محمد مرزوق. تم التطوير باستخدام Next.js و Tailwind CSS و Framer Motion.",
    "footer.backToTop": "العودة للأعلى",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot
  );

  const direction: "ltr" | "rtl" = language === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.setAttribute("dir", direction);
    document.documentElement.setAttribute("lang", language);
  }, [direction, language]);

  const setLanguage = useCallback((lang: Language) => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors in restricted browsing contexts
    }
    document.documentElement.setAttribute(
      "dir",
      lang === "ar" ? "rtl" : "ltr"
    );
    document.documentElement.setAttribute("lang", lang);
    window.dispatchEvent(new Event(LANG_CHANGE_EVENT));
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === "en" ? "ar" : "en");
  }, [language, setLanguage]);

  const t = useCallback(
    (key: string): string => {
      const dict = translations[language] || translations.en;
      return (dict as Record<string, string>)[key] || key;
    },
    [language]
  );

  const contextValue = useMemo(
    () => ({
      language,
      direction,
      setLanguage,
      toggleLanguage,
      t,
    }),
    [language, direction, setLanguage, toggleLanguage, t]
  );

  return (
    <LanguageContext.Provider value={contextValue}>
      <div dir={direction} className="min-h-screen w-full">
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useI18n must be used within a LanguageProvider");
  }
  return context;
}
