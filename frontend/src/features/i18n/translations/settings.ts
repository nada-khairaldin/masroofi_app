import type { AppLocale } from "../types";

export interface SettingsCopy {
  header: {
    title: string;
    subtitle: string;
    badge: string;
  };
  profile: {
    title: string;
    subtitle: string;
    activeBadge: string;
    nameUpdated: string;
    nameMinError: string;
    nameErrorFallback: string;
    fullNameLabel: string;
    namePlaceholder: string;
    saveTitle: string;
    save: string;
    cancelTitle: string;
    defaultUserName: string;
    editName: string;
    emailLabel: string;
    securedBadge: string;
    joinDateLabel: string;
  };
  currencyAndCycle: {
    title: string;
    subtitle: string;
    currentPrefix: string;
    dayPrefix: string;
    saveSuccess: string;
    saveErrorFallback: string;
    currencyLabel: string;
    currencyHint: string;
    currencyGroupAria: string;
    renewalLabel: string;
    renewalHint: string;
    quickDaysLabel: string;
    quickDays: Array<{ day: number; label: string; note: string }>;
    selectedDayLabel: string;
    selectedDayHint: string;
    prevDay: string;
    nextDay: string;
    dayBadgePrefix: string;
    sliderAria: string;
    sliderStart: string;
    sliderMid: string;
    sliderEnd: string;
    explainTitle: string;
    explainBody1: string;
    explainBody2: string;
    explainNote1: string;
    explainNoteBold: string;
    explainNote2: string;
    unsavedNotice: string;
    syncedNotice: string;
    resetChanges: string;
    savingSettings: string;
    saveSettings: string;
  };
  budgetPlans: {
    title: string;
    subtitle: string;
    defaultBudgetLabel: string;
    defaultBudgetHint: string;
    unset: string;
    activeCycleLabel: string;
    activeCycleHintPlain: string;
    activeCycleHintUntil: (date: string) => string;
    editDefaultBtn: string;
    editCurrentBtn: string;
    differenceTitle: string;
    defaultExplainPrefix: string;
    defaultExplainBody: string;
    activeExplainPrefix: string;
    activeExplainBody: string;
  };
  languageSection: {
    title: string;
    subtitle: string;
    description: string;
    englishTitle: string;
    englishSub: string;
    englishBadge: string;
    arabicTitle: string;
    arabicSub: string;
    arabicBadge: string;
  };
  appearance: {
    title: string;
    subtitle: string;
    toggleLabel: string;
  };
}

export const SETTINGS_COPY: Record<AppLocale, SettingsCopy> = {
  en: {
    header: {
      title: "Settings & Preferences",
      subtitle: "Manage your profile, language, primary currency, monthly budget cycle, and app theme",
      badge: "System Settings",
    },
    profile: {
      title: "Profile & Account",
      subtitle: "Core account details and display name across Masrofi",
      activeBadge: "Active Account",
      nameUpdated: "Display name updated successfully!",
      nameMinError: "Name must be at least 2 characters long",
      nameErrorFallback: "Could not update name. Please try again later.",
      fullNameLabel: "Full Name:",
      namePlaceholder: "Enter your full name",
      saveTitle: "Save new name",
      save: "Save",
      cancelTitle: "Cancel edit",
      defaultUserName: "Masrofi User",
      editName: "Edit Name",
      emailLabel: "Email Address:",
      securedBadge: "Secured",
      joinDateLabel: "Member Since:",
    },
    currencyAndCycle: {
      title: "Currency & Monthly Budget Cycle",
      subtitle: "Update your official account currency and monthly renewal day inline",
      currentPrefix: "Active:",
      dayPrefix: "Day",
      saveSuccess: "Currency and budget cycle settings saved successfully!",
      saveErrorFallback: "Could not save changes. Please try again later.",
      currencyLabel: "1. Primary Account Currency:",
      currencyHint: "Select your central currency",
      currencyGroupAria: "Select primary currency",
      renewalLabel: "2. Monthly Cycle Renewal Day:",
      renewalHint: "The day your new financial cycle begins every month",
      quickDaysLabel: "Popular quick options:",
      quickDays: [
        { day: 1, label: "Day 1", note: "Start of month" },
        { day: 15, label: "Day 15", note: "Mid-month" },
        { day: 25, label: "Day 25", note: "Payday" },
        { day: 31, label: "Day 31", note: "End of month" },
      ],
      selectedDayLabel: "Selected renewal day:",
      selectedDayHint: "Choose any day between 1 and 31 of the calendar month",
      prevDay: "Previous day",
      nextDay: "Next day",
      dayBadgePrefix: "Day",
      sliderAria: "Budget renewal day slider",
      sliderStart: "1 (Start)",
      sliderMid: "15 (Mid)",
      sliderEnd: "31 (End)",
      explainTitle: "How does the monthly cycle work?",
      explainBody1: "Your financial cycle begins on day ",
      explainBody2: " of each calendar month and continues until the day before the next cycle starts.",
      explainNote1: "Smart handling: In shorter months (such as February), the cycle automatically uses ",
      explainNoteBold: "the last actual day",
      explainNote2: " of that month.",
      unsavedNotice: "You have unsaved changes to currency or renewal day",
      syncedNotice: "Current settings are saved and up to date",
      resetChanges: "Discard Changes",
      savingSettings: "Saving settings...",
      saveSettings: "Save Currency & Cycle",
    },
    budgetPlans: {
      title: "Budget Plan & Limits",
      subtitle: "Manage amounts allocated for your default budget and active spending cycle",
      defaultBudgetLabel: "Default Monthly Budget:",
      defaultBudgetHint: "Applied automatically to new cycles and updates the active cycle",
      unset: "Not set",
      activeCycleLabel: "Current Active Cycle Budget:",
      activeCycleHintPlain: "Dedicated to the active cycle",
      activeCycleHintUntil: (date) => `Dedicated to the active cycle (until ${date})`,
      editDefaultBtn: "Edit Default Budget",
      editCurrentBtn: "Edit Current Cycle Only",
      differenceTitle: "Difference between the two options:",
      defaultExplainPrefix: "Default Budget:",
      defaultExplainBody:
        " Saves your account default, immediately updates the active cycle, and applies automatically to future cycles.",
      activeExplainPrefix: "Current Cycle Only:",
      activeExplainBody:
        " Applies strictly to the current active cycle without changing your account default or other cycles.",
    },
    languageSection: {
      title: "Language & Direction",
      subtitle: "Choose your interface language (persists seamlessly across Landing and App)",
      description: "Active interface language:",
      englishTitle: "English",
      englishSub: "Official Default • LTR Layout",
      englishBadge: "Official",
      arabicTitle: "العربية",
      arabicSub: "واجهة عربية كاملة • RTL",
      arabicBadge: "Arabic",
    },
    appearance: {
      title: "App Appearance & Theme",
      subtitle: "Switch between Light and Dark themes",
      toggleLabel: "Switch Masrofi interface theme:",
    },
  },
  ar: {
    header: {
      title: "الإعدادات والتفضيلات",
      subtitle: "إدارة بيانات الحساب الشخصي، اللغة، العملة المركزية، دورة الميزانية الشهرية، ومظهر التطبيق",
      badge: "إعدادات النظام",
    },
    profile: {
      title: "الملف الشخصي والحساب",
      subtitle: "بيانات المستخدم الأساسية والاسم المعروض في النظام",
      activeBadge: "حساب مفعل ونشط",
      nameUpdated: "تم تحديث اسم المستخدم بنجاح!",
      nameMinError: "يجب أن يتكون الاسم من حرفين على الأقل",
      nameErrorFallback: "تعذر تحديث الاسم، يرجى المحاولة لاحقاً",
      fullNameLabel: "الاسم الكامل:",
      namePlaceholder: "أدخل اسمك الكامل",
      saveTitle: "حفظ الاسم الجديد",
      save: "حفظ",
      cancelTitle: "إلغاء التعديل",
      defaultUserName: "مستخدم مصروفي",
      editName: "تعديل الاسم",
      emailLabel: "البريد الإلكتروني:",
      securedBadge: "مؤمّن",
      joinDateLabel: "تاريخ الانضمام:",
    },
    currencyAndCycle: {
      title: "العملة المعتمدة ودورة الميزانية الشهرية",
      subtitle: "تعديل العملة الرسمية ويوم تجديد الدورة المالية الشهرية لحسابك مباشرة دون مغادرة الصفحة",
      currentPrefix: "المعتمد حالياً:",
      dayPrefix: "اليوم",
      saveSuccess: "تم حفظ إعدادات العملة ودورة الميزانية بنجاح!",
      saveErrorFallback: "تعذر حفظ التعديلات، يرجى المحاولة لاحقاً",
      currencyLabel: "1. العملة المعتمدة في النظام:",
      currencyHint: "اختر عملة الحساب المركزية",
      currencyGroupAria: "اختيار العملة المعتمدة",
      renewalLabel: "2. يوم تجديد دورة الميزانية الشهرية:",
      renewalHint: "اليوم الذي تبدأ فيه الدورة المالية الجديدة شهرياً",
      quickDaysLabel: "خيارات شائعة وسريعة:",
      quickDays: [
        { day: 1, label: "اليوم 1", note: "بداية الشهر" },
        { day: 15, label: "اليوم 15", note: "منتصف الشهر" },
        { day: 25, label: "اليوم 25", note: "إيداع الرواتب" },
        { day: 31, label: "اليوم 31", note: "نهاية الشهر" },
      ],
      selectedDayLabel: "اليوم المعتمد لتجديد الدورة:",
      selectedDayHint: "اختر أي يوم بين 1 و 31 من الشهر التقويمي",
      prevDay: "اليوم السابق",
      nextDay: "اليوم التالي",
      dayBadgePrefix: "اليوم",
      sliderAria: "شريط تمرير يوم تجديد دورة الميزانية",
      sliderStart: "1 (بداية الشهر)",
      sliderMid: "15 (المنتصف)",
      sliderEnd: "31 (نهاية الشهر)",
      explainTitle: "كيف تعمل دورة الميزانية الشهرية؟",
      explainBody1: "تبدأ دورتك المالية في اليوم ",
      explainBody2: " من كل شهر ميلادي، وتستمر حتى اليوم السابق لبدء الدورة التالية.",
      explainNote1: "ملاحظة ذكية: في الأشهر التي تقل أيامها عن اليوم المختار (مثل شهر فبراير)، يتم اعتماد ",
      explainNoteBold: "اليوم الأخير الفعلي",
      explainNote2: " من الشهر تلقائياً لضمان سلاسة الحسابات.",
      unsavedNotice: "لديك تعديلات غير محفوظة على العملة أو يوم التجديد",
      syncedNotice: "الإعدادات الحالية محفوظة ومطابقة للحساب",
      resetChanges: "تراجع عن التعديل",
      savingSettings: "جاري حفظ الإعدادات...",
      saveSettings: "حفظ تعديلات العملة والدورة",
    },
    budgetPlans: {
      title: "خطة وسقوف الميزانية",
      subtitle: "إدارة المبالغ المالية المعتمدة للميزانية الافتراضية ودورة الإنفاق النشطة",
      defaultBudgetLabel: "الميزانية الشهرية الافتراضية:",
      defaultBudgetHint: "تُطبق تلقائياً على كل دورة جديدة وتحدث الدورة النشطة",
      unset: "غير محددة",
      activeCycleLabel: "ميزانية الدورة النشطة الحالية:",
      activeCycleHintPlain: "مخصصة للدورة الحالية",
      activeCycleHintUntil: (date) => `مخصصة للدورة الحالية (حتى ${date})`,
      editDefaultBtn: "تعديل الميزانية الافتراضية",
      editCurrentBtn: "تعديل ميزانية الدورة الحالية فقط",
      differenceTitle: "الفرق بين الإجرائين:",
      defaultExplainPrefix: "الميزانية الافتراضية:",
      defaultExplainBody:
        " يحفظ القيمة الافتراضية لحسابك، ويحدث فوراً ميزانية الدورة الحالية النشطة، ويُطبق على جميع الدورات المستقبلية تلقائياً.",
      activeExplainPrefix: "ميزانية الدورة الحالية:",
      activeExplainBody:
        " يخص فقط الدورة الحالية النشطة المنعقدة، ولا يغير الميزانية الافتراضية لحسابك ولا أي دورات سابقة أو قادمة.",
    },
    languageSection: {
      title: "اللغة واتجاه الواجهة",
      subtitle: "اختر لغة التطبيق (يُعتمد الاختيار فوراً في صفحة الهبوط وجميع شاشات الحساب)",
      description: "لغة الواجهة الحالية:",
      englishTitle: "English",
      englishSub: "اللغة الرسمية الافتراضية • LTR",
      englishBadge: "الافتراضية",
      arabicTitle: "العربية",
      arabicSub: "واجهة عربية كاملة • RTL",
      arabicBadge: "عربي",
    },
    appearance: {
      title: "مظهر التطبيق والسمة",
      subtitle: "التبديل بين الوضع الفاتح والوضع الليلي الداكن",
      toggleLabel: "تغيير سمة واجهة مصروفي:",
    },
  },
};
