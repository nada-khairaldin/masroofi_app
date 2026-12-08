export type LandingLocale = "ar" | "en";

export interface LandingCopy {
  nav: {
    features: string;
    howItWorks: string;
    about: string;
    ctaGuest: string;
    ctaAuth: string;
    login: string;
    languageLabel: string;
    switchToLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    headline: string;
    description: string;
    primaryCtaGuest: string;
    primaryCtaAuth: string;
    secondaryCta: string;
    floatingAlertTitle: string;
    floatingAlertSub: string;
  };
  heroPreview: {
    sampleBadge: string;
    cycleLabel: string;
    monthlyBudgetTitle: string;
    totalExpensesTitle: string;
    remainingTitle: string;
    spentBadge: string;
    chartTitle: string;
    chartSub: string;
    categoriesTitle: string;
    currencySymbol: string;
    chartData: Array<{ day: string; amount: number }>;
    categories: Array<{ name: string; spent: number; limit: number; color: string }>;
  };
  features: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: Array<{
      id: "budget" | "expenses" | "alerts" | "security";
      title: string;
      description: string;
    }>;
  };
  howItWorks: {
    eyebrow: string;
    heading: string;
    subheading: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  showcase: {
    eyebrow: string;
    heading: string;
    description: string;
    benefits: string[];
    previewTabs: {
      categories: string;
      reports: string;
    };
    sampleTag: string;
    warningBannerTitle: string;
    warningBannerDesc: string;
    donutTitle: string;
    donutTotalLabel: string;
    donutData: Array<{ name: string; value: number; pct: number; color: string }>;
    limitsTitle: string;
    limitRows: Array<{
      name: string;
      spentLabel: string;
      limitLabel: string;
      pct: number;
      statusLabel: string;
      tone: "success" | "warning" | "danger";
    }>;
    reportsMetrics: Array<{
      label: string;
      value: string;
      hint: string;
      tone: "teal" | "navy" | "gold";
    }>;
    comparisonTitle: string;
    comparisonSub: string;
    comparisonBadge: string;
    cycleNote: string;
  };
  brandStory: {
    eyebrow: string;
    headline: string;
    description: string;
    stat1Value: string;
    stat1Label: string;
    stat2Value: string;
    stat2Label: string;
  };
  finalCta: {
    heading: string;
    description: string;
    ctaGuest: string;
    ctaAuth: string;
  };
  footer: {
    tagline: string;
    productTitle: string;
    accountTitle: string;
    about: string;
    features: string;
    howItWorks: string;
    login: string;
    register: string;
    dashboard: string;
    languageLabel: string;
    copyright: string;
  };
}

export const LANDING_COPY: Record<LandingLocale, LandingCopy> = {
  ar: {
    nav: {
      features: "المميزات",
      howItWorks: "كيف يعمل",
      about: "عن مصروفي",
      ctaGuest: "ابدأ مجانًا",
      ctaAuth: "لوحة التحكم",
      login: "تسجيل الدخول",
      languageLabel: "EN",
      switchToLabel: "Switch to English",
      openMenu: "فتح القائمة",
      closeMenu: "إغلاق القائمة",
    },
    hero: {
      headline: "فلوسك إلها مستقبل، ابدأ نظّمها اليوم.",
      description:
        "تابع دخلك ومصروفاتك، خطّط لميزانيتك الشهرية، وخليك دائمًا عارف وين بتروح فلوسك.",
      primaryCtaGuest: "ابدأ مجانًا",
      primaryCtaAuth: "الانتقال إلى لوحة التحكم",
      secondaryCta: "اكتشف كيف يعمل",
      floatingAlertTitle: "ضمن النطاق الآمن",
      floatingAlertSub: "تبقّى 39.8% من ميزانية دورتك",
    },
    heroPreview: {
      sampleBadge: "معاينة تفاعلية",
      cycleLabel: "مرحبًا بك 👋",
      monthlyBudgetTitle: "إجمالي الميزانية",
      totalExpensesTitle: "المصروفات حتى الآن",
      remainingTitle: "المتبقي لي",
      spentBadge: "60.2% مُستهلك",
      chartTitle: "المصروفات الشهرية",
      chartSub: "يناير – يونيو",
      categoriesTitle: "توزيع المصروفات",
      currencySymbol: "₪",
      chartData: [
        { day: "يناير", amount: 1850 },
        { day: "فبراير", amount: 1420 },
        { day: "مارس", amount: 1680 },
        { day: "أبريل", amount: 2150 },
        { day: "مايو", amount: 1790 },
        { day: "يونيو", amount: 1940 },
      ],
      categories: [
        { name: "طعام وبقالة", spent: 1850, limit: 2500, color: "#168A72" },
        { name: "فواتير وسكن", spent: 1620, limit: 2000, color: "#14253D" },
        { name: "مواصلات", spent: 940, limit: 1100, color: "#E9B44C" },
        { name: "أخرى", spent: 710, limit: 1200, color: "#64748B" },
      ],
    },
    features: {
      eyebrow: "مصمّم للوضوح والتحكم",
      heading: "كل ما تحتاجه لإدارة أموالك بثقة",
      subheading:
        "أدوات عملية مبنية على واقع مصروفاتك اليومية، بدون تعقيد أو جداول مملة.",
      items: [
        {
          id: "budget",
          title: "إدارة الميزانية الشهرية",
          description:
            "حدّد سقف ميزانيتك الشهرية واختر يوم تجديد دورتك بما يناسب موعد راتبك من 1 إلى 31.",
        },
        {
          id: "expenses",
          title: "تتبع المصروفات بوضوح",
          description:
            "سجّل مصروفاتك في ثوانٍ وصنّفها لتعرف بالضبط أين تذهب أموالك كل شهر.",
        },
        {
          id: "alerts",
          title: "تنبيهات حدود الإنفاق الذكية",
          description:
            "مؤشرات واضحة عند الاقتراب من السقف (85%) أو الوصول للمرحلة الحرجة (95%) قبل التجاوز.",
        },
        {
          id: "security",
          title: "الخصوصية وأمان البيانات",
          description:
            "حماية بياناتك المالية عبر جلسات مصادقة مشفرة وعزل كامل لحسابك الشخصي.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "ثلاث خطوات بسيطة",
      heading: "كيف يعمل مصروفي؟",
      subheading: "ابدأ في أقل من دقيقتين وحافظ على توازنك المالي طوال الشهر.",
      steps: [
        {
          number: "01",
          title: "حدّد ميزانيتك",
          description:
            "اختر عملتك، حدّد يوم تجديد دورتك الشهرية، وضع سقفًا واضحًا لميزانيتك وتصنيفاتك.",
        },
        {
          number: "02",
          title: "سجّل مصروفاتك",
          description:
            "أضف مصروفاتك اليومية بسهولة مع التصنيف والمبلغ والتاريخ ليبقى سجلّك محدثًا دائمًا.",
        },
        {
          number: "03",
          title: "راقب تقدّمك المالي",
          description:
            "راجع التقارير الدورية وتوزيع التصنيفات لتكتشف عادات الصرف وتبني فائضًا ماليًا.",
        },
      ],
    },
    showcase: {
      eyebrow: "نظرة أعمق على النظام",
      heading: "تحليلات وتقارير تمنحك رؤية كاملة قبل أن تتجاوز الميزانية",
      description:
        "انتقل بسهولة بين مراقبة حدود التصنيفات والتقارير المقارنة للدورات المالية لاكتشاف فرص التوفير مبكرًا.",
      benefits: [
        "متابعة شاملة لدورة الميزانية الحالية والسابقة",
        "تصنيفات مرنة بأيقونات وحدود إنفاق مخصصة",
        "تقارير مالية مفصّلة مع تصفية ورسوم بيانية تفاعلية",
        "تنبيهات ذكية عند الاقتراب من السقف (85% و95%)",
      ],
      previewTabs: {
        categories: "حدود التصنيفات والتنبيهات",
        reports: "مقارنة الدورات والتقارير",
      },
      sampleTag: "بيانات توضيحية",
      warningBannerTitle: "تنبيه اقتراب من السقف: المواصلات (85.5%)",
      warningBannerDesc: "المتبقي لهذا التصنيف 160 ₪ فقط قبل نهاية الدورة الحالية.",
      donutTitle: "توزيع الإنفاق حسب التصنيف",
      donutTotalLabel: "الإجمالي",
      donutData: [
        { name: "طعام وبقالة", value: 1850, pct: 36, color: "#168A72" },
        { name: "فواتير وسكن", value: 1620, pct: 32, color: "#14253D" },
        { name: "مواصلات", value: 940, pct: 18, color: "#E9B44C" },
        { name: "أخرى", value: 710, pct: 14, color: "#64748B" },
      ],
      limitsTitle: "حالة السقوف المالية",
      limitRows: [
        {
          name: "طعام وبقالة",
          spentLabel: "1,850 ₪",
          limitLabel: "2,500 ₪",
          pct: 74,
          statusLabel: "طبيعي",
          tone: "success",
        },
        {
          name: "مواصلات",
          spentLabel: "940 ₪",
          limitLabel: "1,100 ₪",
          pct: 85.5,
          statusLabel: "قريب من السقف",
          tone: "warning",
        },
        {
          name: "تسوق وترفيه",
          spentLabel: "765 ₪",
          limitLabel: "800 ₪",
          pct: 95.6,
          statusLabel: "حرج",
          tone: "danger",
        },
      ],
      reportsMetrics: [
        {
          label: "متوسط الصرف اليومي",
          value: "170.6 ₪",
          hint: "أقل بـ 14% عن الدورة السابقة",
          tone: "teal",
        },
        {
          label: "معدل الالتزام بالميزانية",
          value: "88%",
          hint: "أفضل من الشهر الماضي",
          tone: "navy",
        },
        {
          label: "الفائض المتوقع",
          value: "1,420 ₪",
          hint: "بناءً على وتيرة الصرف الحالية",
          tone: "gold",
        },
      ],
      comparisonTitle: "مقارنة الدورة الحالية بالسابقة",
      comparisonSub: "انخفاض ملحوظ في الإنفاق غير الضروري خلال آخر دورتين",
      comparisonBadge: "تحسّن بنسبة +12.4%",
      cycleNote: "دورة شهرية مخصصة: 1 – 30 من كل شهر • عملات مدعومة: ₪ / $ / د.أ / €",
    },
    brandStory: {
      eyebrow: "فلسفة مصروفي",
      headline: "كل خطوة صغيرة اليوم، تصنع فرقًا في مستقبلك.",
      description:
        "التوفير لا يبدأ بمبالغ كبيرة، بل بقرارات صغيرة ووعي أكبر بكيفية استخدام أموالك.",
      stat1Value: "قرار يومي واعٍ",
      stat1Label: "تراكم المدخرات الصغيرة بانتظام",
      stat2Value: "رؤية شهرية واضحة",
      stat2Label: "تخطيط أدق لدوراتك المالية القادمة",
    },
    finalCta: {
      heading: "جاهز تبدأ رحلة تحكمك بأموالك؟",
      description:
        "أنشئ حسابك المجاني خلال ثوانٍ واضبط أول دورة ميزانية لك بكل بساطة.",
      ctaGuest: "ابدأ مجانًا الآن",
      ctaAuth: "افتح لوحة التحكم",
    },
    footer: {
      tagline:
        "تطبيق عملي لإدارة المصروفات الشخصية والميزانية الشهرية بوضوح وموثوقية.",
      productTitle: "المنتج",
      accountTitle: "الحساب",
      about: "عن مصروفي",
      features: "المميزات",
      howItWorks: "كيف يعمل",
      login: "تسجيل الدخول",
      register: "إنشاء حساب مجاني",
      dashboard: "لوحة التحكم",
      languageLabel: "اللغة",
      copyright: "جميع الحقوق محفوظة © 2026 — مصروفي (Masrofi)",
    },
  },

  en: {
    nav: {
      features: "Features",
      howItWorks: "How It Works",
      about: "About Masroofi",
      ctaGuest: "Get Started for Free",
      ctaAuth: "Dashboard",
      login: "Log In",
      languageLabel: "العربية",
      switchToLabel: "التحويل إلى العربية",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: {
      headline: "Your money has a future. Start managing it today.",
      description:
        "Track your income and expenses, plan your monthly budget, and always know where your money goes.",
      primaryCtaGuest: "Get Started for Free",
      primaryCtaAuth: "Go to Dashboard",
      secondaryCta: "Discover How It Works",
      floatingAlertTitle: "Healthy Pace",
      floatingAlertSub: "39.8% of cycle budget remaining",
    },
    heroPreview: {
      sampleBadge: "Sample Preview",
      cycleLabel: "Welcome back 👋",
      monthlyBudgetTitle: "Monthly Budget",
      totalExpensesTitle: "Spent So Far",
      remainingTitle: "Remaining",
      spentBadge: "60.2% used",
      chartTitle: "Monthly Spending",
      chartSub: "Jan – Jun",
      categoriesTitle: "By Category",
      currencySymbol: "$",
      chartData: [
        { day: "Jan", amount: 520 },
        { day: "Feb", amount: 410 },
        { day: "Mar", amount: 490 },
        { day: "Apr", amount: 610 },
        { day: "May", amount: 510 },
        { day: "Jun", amount: 560 },
      ],
      categories: [
        { name: "Food & Groceries", spent: 540, limit: 720, color: "#168A72" },
        { name: "Housing & Bills", spent: 470, limit: 580, color: "#14253D" },
        { name: "Transport", spent: 260, limit: 300, color: "#E9B44C" },
        { name: "Other", spent: 180, limit: 350, color: "#64748B" },
      ],
    },
    features: {
      eyebrow: "Built for Clarity & Control",
      heading: "Everything you need to stay ahead of your spending",
      subheading:
        "Practical tools designed around real monthly habits—without spreadsheets or clutter.",
      items: [
        {
          id: "budget",
          title: "Budget Management",
          description:
            "Set your monthly budget and align your renewal day (1–31) directly with your payday.",
        },
        {
          id: "expenses",
          title: "Expense Tracking",
          description:
            "Log expenses in seconds and organize them into categories to always know where your money goes.",
        },
        {
          id: "alerts",
          title: "Smart Notifications",
          description:
            "Automatic threshold indicators warn you at 85% and 95% before a category goes over budget.",
        },
        {
          id: "security",
          title: "Privacy and Security",
          description:
            "Keep your personal financial records protected with encrypted authentication and strict account isolation.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "Three Clear Steps",
      heading: "How Masroofi Works",
      subheading:
        "Get set up in under two minutes and stay in control every day of the month.",
      steps: [
        {
          number: "01",
          title: "Set Your Budget",
          description:
            "Choose your currency, pick your monthly cycle renewal day, and allocate spending limits.",
        },
        {
          number: "02",
          title: "Track Your Expenses",
          description:
            "Add and categorize daily expenses effortlessly so your remaining balance is always accurate.",
        },
        {
          number: "03",
          title: "Monitor Your Financial Progress",
          description:
            "Review visual reports and category breakdowns to understand habits and grow monthly savings.",
        },
      ],
    },
    showcase: {
      eyebrow: "Product Showcase",
      heading: "Deep visibility into categories, thresholds, and cycle reports",
      description:
        "Switch between live category limit tracking and period comparison analytics to spot overspending early.",
      benefits: [
        "Full overview of current and previous budget cycles",
        "Custom spending categories with tailored limits",
        "Interactive visual reports with category & date filters",
        "Proactive limit alerts at 85% and 95% thresholds",
      ],
      previewTabs: {
        categories: "Category Limits & Alerts",
        reports: "Cycle Reports & Insights",
      },
      sampleTag: "Sample Data",
      warningBannerTitle: "Approaching Limit: Transport (85.5%)",
      warningBannerDesc: "Only $40 left in this category before the current cycle renews.",
      donutTitle: "Spending by Category",
      donutTotalLabel: "Total",
      donutData: [
        { name: "Food & Groceries", value: 540, pct: 37, color: "#168A72" },
        { name: "Housing & Bills", value: 470, pct: 32, color: "#14253D" },
        { name: "Transport", value: 260, pct: 18, color: "#E9B44C" },
        { name: "Other", value: 180, pct: 13, color: "#64748B" },
      ],
      limitsTitle: "Category Spending Limits",
      limitRows: [
        {
          name: "Food & Groceries",
          spentLabel: "$540",
          limitLabel: "$720",
          pct: 75,
          statusLabel: "On Track",
          tone: "success",
        },
        {
          name: "Transport",
          spentLabel: "$260",
          limitLabel: "$300",
          pct: 86.7,
          statusLabel: "Near Limit",
          tone: "warning",
        },
        {
          name: "Shopping & Leisure",
          spentLabel: "$229",
          limitLabel: "$240",
          pct: 95.4,
          statusLabel: "Critical",
          tone: "danger",
        },
      ],
      reportsMetrics: [
        {
          label: "Daily Spend Average",
          value: "$48.30",
          hint: "14% lower than previous cycle",
          tone: "teal",
        },
        {
          label: "Budget Discipline",
          value: "88%",
          hint: "Improved vs. last month",
          tone: "navy",
        },
        {
          label: "Projected Surplus",
          value: "$410",
          hint: "At your current spending pace",
          tone: "gold",
        },
      ],
      comparisonTitle: "Current vs. Previous Cycle",
      comparisonSub: "Consistent reduction in discretionary spend over two cycles",
      comparisonBadge: "+12.4% Saved",
      cycleNote: "Flexible cycle: Day 1 – 31 • Currencies: ₪ / $ / JOD / €",
    },
    brandStory: {
      eyebrow: "Why Masroofi",
      headline: "Small steps today can make a difference in your financial future.",
      description:
        "Saving doesn't start with large amounts. It starts with small decisions and a better understanding of how you manage your money.",
      stat1Value: "Consistent daily habits",
      stat1Label: "Small savings compound steadily over time",
      stat2Value: "Clear monthly visibility",
      stat2Label: "Better decisions across every budget cycle",
    },
    finalCta: {
      heading: "Ready to take control of your finances?",
      description:
        "Create your free account in seconds and set up your first custom budget cycle today.",
      ctaGuest: "Get Started for Free",
      ctaAuth: "Open Dashboard",
    },
    footer: {
      tagline:
        "A modern personal finance and monthly budget manager built for clarity and trust.",
      productTitle: "Product",
      accountTitle: "Account",
      about: "About Masroofi",
      features: "Features",
      howItWorks: "How It Works",
      login: "Log In",
      register: "Create Free Account",
      dashboard: "Dashboard",
      languageLabel: "Language",
      copyright: "All rights reserved © 2026 — Masroofi (مصروفي)",
    },
  },
};
