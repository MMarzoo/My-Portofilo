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
    // Nav & Chapters
    "nav.logo": "MM",
    "nav.available": "Available for Work",
    "nav.home": "Home",
    "nav.about": "01 About",
    "nav.metrics": "01 About",
    "nav.skills": "02 Skills",
    "nav.projects": "03 Projects",
    "nav.contact": "04 Contact",
    "nav.toggleTheme": "Toggle Theme",
    "nav.toggleLanguage": "العربية",

    // Hero
    "hero.greeting": "Hello, I'm Mohamed Marzouk",
    "hero.roleBadge": "Junior Frontend Engineer",
    "hero.liveStatus": "OPEN TO WORK",
    "hero.roles": "Frontend Engineer|React|Next.js|WebSockets",
    "hero.headline":
      "Frontend Engineer crafting Real-Time, Scalable, and High-Performance Web Applications.",
    "hero.subheadline":
      "Building dynamic B2B SaaS platforms and real-time interfaces with React, Next.js, and WebSockets.",
    "hero.downloadCv": "Download CV",
    "hero.viewProjects": "View Projects",
    "hero.experienceBadge": "1+ Year of Production Experience",
    "hero.location": "Cairo, Egypt • Remote Worldwide",
    "hero.figCaption": "FIG. 01 — MOHAMED MARZOUK / CAIRO, EG",
    "hero.scrollCue": "SCROLL CHAPTERS",

    // Chapter 01 — About & Metrics
    "metrics.chapter": "CHAPTER 01 — ABOUT & IMPACT",
    "metrics.badge": "01 / ABOUT",
    "metrics.title": "Engineered for Speed, Scale & Precision",
    "metrics.subtitle":
      "Proven architectural improvements delivered across production systems and high-throughput platforms.",
    "metrics.editorialBio":
      "Focused on clean state management, real-time data synchronization, and responsive interfaces across desktop and mobile devices.",
    "metrics.item1.value": "+35%",
    "metrics.item1.title": "API Speed",
    "metrics.item1.desc":
      "Optimized request pipelines, intelligent caching layers, and decoupled edge processing.",
    "metrics.item2.value": "+35%",
    "metrics.item2.title": "Sync Speed",
    "metrics.item2.desc":
      "Architected low-latency WebSocket protocols and state reconciliation algorithms.",
    "metrics.item3.value": "-20%",
    "metrics.item3.title": "Drop-offs",
    "metrics.item3.desc":
      "Reduced bounce rates through instant micro-frontends, fast page loads, and friction-free UX.",

    // Chapter 02 — Skills
    "skills.chapter": "CHAPTER 02 — TECHNICAL STACK",
    "skills.badge": "02 / SKILLS",
    "skills.title": "Skills & Tech Stack",
    "skills.subtitle":
      "Modern frontend architecture powered by TypeScript, Next.js, and real-time state synchronization.",
    "skills.tab1": "tech-stack.json",
    "skills.tab2": "architecture.tsx",
    "skills.tab3": "experience.config.ts",
    "skills.copy": "Copy File",
    "skills.copied": "Copied!",

    // Chapter 03 — Projects Cards
    "projects.chapter": "CHAPTER 03 — SELECTED WORKS",
    "projects.badge": "03 / PROJECTS",
    "projects.title": "Featured Projects",
    "projects.subtitle":
      "Architecting resilient B2B SaaS, real-time community systems, and full-stack commerce platforms.",
    "projects.privateProject": "Private project",

    "projects.telnova.title": "TelNova B2B SaaS",
    "projects.telnova.subtitle": "Enterprise Fleet Telemetry & Operations Dashboard",
    "projects.telnova.desc":
      "High-concurrency B2B platform engineered with dynamic tracking, Strapi headless CMS, and real-time WebSockets for telemetry visualization.",
    "projects.telnova.tag1": "Dynamic Tracking",
    "projects.telnova.tag2": "Strapi CMS",
    "projects.telnova.tag3": "WebSockets",

    "projects.eshare.title": "Eshare Books",
    "projects.eshare.subtitle": "Team Project · React Frontend",
    "projects.eshare.desc":
      "Team project: a community marketplace to list, sell, borrow and donate books, with user auth, wishlists, orders and real-time chat. My work was mainly on the React frontend, plus backend work in Node.js and MongoDB.",
    "projects.eshare.tag1": "React",
    "projects.eshare.tag2": "Socket.io",
    "projects.eshare.tag3": "MongoDB",

    "projects.mern.title": "MERN E-Commerce",
    "projects.mern.subtitle": "Scalable Digital Storefront & Merchant Suite",
    "projects.mern.desc":
      "End-to-end full stack commerce solution backed by Redux Toolkit for complex cart state, secure PayPal checkout integration, and custom dynamic theming.",
    "projects.mern.tag1": "Redux Toolkit",
    "projects.mern.tag2": "PayPal Integration",
    "projects.mern.tag3": "Theming",

    "projects.liveDemo": "Live Demo",
    "projects.sourceCode": "Source Code",
    "projects.viewDetails": "Explore Project",

    // Chapter 04 — Contact
    "contact.chapter": "CHAPTER 04 — DISPATCH",
    "contact.badge": "04 / CONTACT",
    "contact.title": "Let's Build Something Exceptional",
    "contact.subtitle":
      "Have a high-scale product or frontend challenge? Let's discuss how we can create high-impact software together.",
    "contact.directHeading": "Direct Channels",
    "contact.directSub":
      "Whether you have an upcoming product, are hiring a frontend specialist, or want to discuss real-time systems, write directly.",
    "contact.availabilityNote":
      "Open to worldwide remote contracts and full-time frontend engineering roles.",
    "contact.name": "Full Name",
    "contact.namePlaceholder": "e.g. Sarah Jenkins",
    "contact.email": "Work Email",
    "contact.emailPlaceholder": "sarah@company.com",
    "contact.message": "Project Details",
    "contact.messagePlaceholder":
      "Describe your project goals, tech stack, or timeline...",
    "contact.send": "Send Message",
    "contact.sending": "Sending...",
    "contact.success":
      "Message sent! Thank you, I will respond within 24 hours.",
    "contact.thankYou": "Transmission Received",
    "contact.sendAnother": "Send Another Message",
    "contact.emailDirect": "Email Directly",
    "contact.whatsapp": "WhatsApp",
    "contact.whatsappAction": "Chat on WhatsApp",
    "contact.github": "GitHub Profile",
    "contact.linkedin": "LinkedIn Profile",
    "fab.whatsapp": "Chat on WhatsApp",

    // Footer
    "footer.rights":
      "© Mohamed Marzouk. Crafted with Next.js, Tailwind CSS & Framer Motion.",
    "footer.backToTop": "Back to top",
  },
  ar: {
    // Nav & Chapters
    "nav.logo": "MM",
    "nav.available": "متاح للعمل",
    "nav.home": "الرئيسية",
    "nav.about": "٠١ نبذة",
    "nav.metrics": "٠١ نبذة",
    "nav.skills": "٠٢ المهارات",
    "nav.projects": "٠٣ المشاريع",
    "nav.contact": "٠٤ تواصل",
    "nav.toggleTheme": "تبديل المظهر",
    "nav.toggleLanguage": "English",

    // Hero
    "hero.greeting": "مرحباً، أنا محمد مرزوق",
    "hero.roleBadge": "مهندس واجهات أمامية أول",
    "hero.liveStatus": "متاح للعمل",
    "hero.roles": "مهندس واجهات أمامية|React|Next.js|WebSockets",
    "hero.headline":
      "مهندس واجهات أمامية يصنع تطبيقات ويب فورية، قابلة للتوسع وفائقة الأداء.",
    "hero.subheadline":
      "بناء منصات B2B SaaS ديناميكية وواجهات تفاعلية لحظية باستخدام React و Next.js و WebSockets.",
    "hero.downloadCv": "تحميل السيرة الذاتية",
    "hero.viewProjects": "عرض المشاريع",
    "hero.experienceBadge": "أكثر من سنة من الخبرة في بيئات الإنتاج",
    "hero.location": "القاهرة، مصر • متاح للعمل عن بعد عالمياً",
    "hero.figCaption": "شكل ٠١ — محمد مرزوق / القاهرة، مصر",
    "hero.scrollCue": "تصفح الفصول",

    // Chapter 01 — About & Metrics
    "metrics.chapter": "الفصل ٠١ — نبذة والأثر الهندسي",
    "metrics.badge": "٠١ / نبذة",
    "metrics.title": "هندسة برمجية للسرعة، الكفاءة والتوسع",
    "metrics.subtitle":
      "تحسينات معمارية مثبتة على بيئات الإنتاج الفعلية والأنظمة ذات الأحمال العالية.",
    "metrics.editorialBio":
      "تركيز على إدارة الحالة بدقة، والمزامنة الفورية للبيانات، وواجهات سريعة التحميل تعمل بكفاءة على كل الأجهزة.",
    "metrics.item1.value": "+35%",
    "metrics.item1.title": "سرعة استجابة الـ API",
    "metrics.item1.desc":
      "تحسين مسارات الطلبات، طبقات تخزين مؤقت ذكية ومعالجة موزعة على حواف الشبكة.",
    "metrics.item2.value": "+35%",
    "metrics.item2.title": "سرعة المزامنة اللحظية",
    "metrics.item2.desc":
      "معمارية بروتوكولات WebSockets منخفضة التأخير وخوارزميات تسوية بيانات فورية.",
    "metrics.item3.value": "-20%",
    "metrics.item3.title": "تقليل معدل الارتداد",
    "metrics.item3.desc":
      "خفض معدلات المغادرة عبر الانتقال الفوري للواجهات، وتحميل أسرع وتجربة مستخدم سلسة.",

    // Chapter 02 — Skills
    "skills.chapter": "الفصل ٠٢ — البنية التقنية",
    "skills.badge": "٠٢ / المهارات",
    "skills.title": "المهارات والتقنيات الأساسية",
    "skills.subtitle":
      "معمارية فرونت إند حديثة تعتمد على TypeScript و Next.js والمزامنة الفورية للبيانات.",
    "skills.tab1": "tech-stack.json",
    "skills.tab2": "architecture.tsx",
    "skills.tab3": "experience.config.ts",
    "skills.copy": "نسخ الملف",
    "skills.copied": "تم النسخ!",

    // Chapter 03 — Projects Cards
    "projects.chapter": "الفصل ٠٣ — أبرز الأعمال",
    "projects.badge": "٠٣ / المشاريع",
    "projects.title": "المشاريع المختارة",
    "projects.subtitle":
      "تطوير منصات B2B SaaS مرنة، وأنظمة مجتمعية تفاعلية، ومتاجر إلكترونية متكاملة.",
    "projects.privateProject": "مشروع خاص",

    "projects.telnova.title": "منصة TelNova B2B SaaS",
    "projects.telnova.subtitle": "لوحة تحكم وتتبع لحظي لأساطيل الاتصالات المؤسسية",
    "projects.telnova.desc":
      "منصة مؤسسية تدعم التتبع الحي للأساطيل، والتكامل مع Strapi CMS، واستخدام WebSockets لعرض البيانات لحظياً.",
    "projects.telnova.tag1": "تتبع ديناميكي",
    "projects.telnova.tag2": "Strapi CMS",
    "projects.telnova.tag3": "WebSockets",

    "projects.eshare.title": "منصة Eshare Books",
    "projects.eshare.subtitle": "مشروع جماعي · واجهة React",
    "projects.eshare.desc":
      "مشروع تيم: منصة لعرض وبيع واستعارة وإهداء الكتب، فيها تسجيل مستخدمين وقائمة أمنيات وطلبات وشات لحظي. شغلي كان أساساً على واجهة React، مع شغل على الباك إند بـ Node.js وMongoDB.",
    "projects.eshare.tag1": "React",
    "projects.eshare.tag2": "Socket.io",
    "projects.eshare.tag3": "MongoDB",

    "projects.mern.title": "متجر MERN E-Commerce",
    "projects.mern.subtitle": "منصة تجارة إلكترونية وإدارة تجار متكاملة",
    "projects.mern.desc":
      "حل تجارة إلكترونية شامل يعتمد على Redux Toolkit لإدارة سلة المشتريات المعقدة، وبوابة PayPal للدفع، ونظام سمات تفاعلي.",
    "projects.mern.tag1": "Redux Toolkit",
    "projects.mern.tag2": "تكامل PayPal",
    "projects.mern.tag3": "سمات مخصصة",

    "projects.liveDemo": "معاينة حية",
    "projects.sourceCode": "الكود المصدري",
    "projects.viewDetails": "استكشف المشروع",

    // Chapter 04 — Contact
    "contact.chapter": "الفصل ٠٤ — تواصل مباشر",
    "contact.badge": "٠٤ / تواصل",
    "contact.title": "لنصنع معاً برمجيات استثنائية",
    "contact.subtitle":
      "هل تبحث عن مهندس واجهات أمامية لبناء منتج ضخم أو حل تحديات معقدة؟ يسعدني التحدث معك.",
    "contact.directHeading": "قنوات التواصل",
    "contact.directSub":
      "سواء كان لديك مشروع قادم، أو فرصة عمل في هندسة الواجهات الأمامية، أو نقاش تقني حول الأنظمة الفورية، تواصل معي مباشرة.",
    "contact.availabilityNote":
      "متاح للعقود عن بعد حول العالم وفرص العمل الدائمة في هندسة الواجهات الأمامية.",
    "contact.name": "الاسم الكامل",
    "contact.namePlaceholder": "مثال: أحمد عبد الله",
    "contact.email": "بريد العمل",
    "contact.emailPlaceholder": "ahmed@company.com",
    "contact.message": "تفاصيل المشروع",
    "contact.messagePlaceholder":
      "أخبرني عن أهداف المشروع، التقنيات المطلوبة، أو الجدول الزمني...",
    "contact.send": "إرسال الرسالة",
    "contact.sending": "جارٍ الإرسال...",
    "contact.success": "تم الإرسال بنجاح! شكراً لك، سأرد عليك خلال 24 ساعة.",
    "contact.thankYou": "تم استلام رسالتك",
    "contact.sendAnother": "إرسال رسالة أخرى",
    "contact.emailDirect": "مراسلة مباشرة",
    "contact.whatsapp": "واتساب",
    "contact.whatsappAction": "تواصل عبر واتساب",
    "contact.github": "حساب GitHub",
    "contact.linkedin": "حساب LinkedIn",
    "fab.whatsapp": "تواصل عبر واتساب",

    // Footer
    "footer.rights":
      "© محمد مرزوق. تم التطوير باستخدام Next.js و Tailwind CSS و Framer Motion.",
    "footer.backToTop": "العودة للأعلى",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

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
      <div dir={direction} lang={language} className="min-h-screen w-full">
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
