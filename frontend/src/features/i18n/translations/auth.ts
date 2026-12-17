import type { AppLocale } from "../types";

export interface AuthCopy {
  layout: {
    footerCopyright: string;
  };
  validation: {
    emailRequired: string;
    emailInvalid: string;
    passwordRequired: string;
    nameMin: string;
    nameMax: string;
    passwordMin: string;
    passwordMax: string;
    confirmRequired: string;
    passwordsMismatch: string;
    currencyInvalid: string;
    renewalDayNumber: string;
    renewalDayInt: string;
    renewalDayRange: string;
  };
  contextErrors: {
    loginRequiredSetup: string;
    loginRequiredBudget: string;
    loginRequiredProfile: string;
  };
  login: {
    title: string;
    secureBadge: string;
    subtitle: string;
    emailLabel: string;
    passwordLabel: string;
    showPassword: string;
    hidePassword: string;
    submit: string;
    submitting: string;
    fallbackError: string;
    noAccount: string;
    createAccount: string;
  };
  register: {
    title: string;
    freeBadge: string;
    subtitle: string;
    successMessage: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailLabel: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    confirmPasswordLabel: string;
    confirmPasswordPlaceholder: string;
    showPassword: string;
    hidePassword: string;
    showConfirmPassword: string;
    hideConfirmPassword: string;
    submit: string;
    submitting: string;
    submitted: string;
    fallbackError: string;
    hasAccount: string;
    loginLink: string;
  };
  budgetSetup: {
    badge: string;
    welcomePrefix: string;
    heading: string;
    subtitle: string;
    invalidBudgetError: string;
    saveErrorFallback: string;
    successBanner: string;
    currencySectionTitle: string;
    currencySectionDesc: string;
    currencyGroupLabel: string;
    renewalSectionTitle: string;
    renewalSectionDesc: string;
    quickDaysLabel: string;
    quickDays: Array<{ day: number; label: string }>;
    selectedDayTitle: string;
    selectedDayHint: string;
    prevDay: string;
    nextDay: string;
    sliderAria: string;
    sliderStart: string;
    sliderEnd: string;
    cycleExplainTitle: string;
    cycleExplainBody1: string;
    cycleExplainBody2: string;
    cycleExplainNote1: string;
    cycleExplainNote2: string;
    cycleExplainNote3: string;
    defaultBudgetTitle: string;
    defaultBudgetDesc: string;
    quickBudgetsLabel: string;
    customBudgetLabel: string;
    defaultBudgetExplainTitle: string;
    defaultBudgetExplainBody1: string;
    defaultBudgetExplainBody2: string;
    defaultBudgetExplainBody3: string;
    defaultBudgetExplainBody4: string;
    defaultBudgetExplainNote: string;
    saving: string;
    savedRedirecting: string;
    saveAndContinue: string;
    logout: string;
  };
}

export const AUTH_COPY: Record<AppLocale, AuthCopy> = {
  en: {
    layout: {
      footerCopyright: "All rights reserved © 2026 — Masrofi (مصروفي)",
    },
    validation: {
      emailRequired: "Please enter your email address",
      emailInvalid: "Please enter a valid email address",
      passwordRequired: "Please enter your password",
      nameMin: "Name must be at least 2 characters",
      nameMax: "Name must not exceed 50 characters",
      passwordMin: "Password must be at least 6 characters",
      passwordMax: "Password must not exceed 100 characters",
      confirmRequired: "Please confirm your password",
      passwordsMismatch: "Passwords do not match",
      currencyInvalid: "Please choose a valid currency (ILS, USD, JOD, EUR)",
      renewalDayNumber: "Renewal day must be a valid number",
      renewalDayInt: "Renewal day must be a whole number",
      renewalDayRange: "Renewal day must be between 1 and 31",
    },
    contextErrors: {
      loginRequiredSetup: "Please log in to complete budget setup",
      loginRequiredBudget: "Please log in to update budget",
      loginRequiredProfile: "Please log in to update profile",
    },
    login: {
      title: "Log In",
      secureBadge: "Secure Account",
      subtitle: "Welcome back to Masrofi! Enter your credentials to continue to your dashboard.",
      emailLabel: "Email Address",
      passwordLabel: "Password",
      showPassword: "Show password",
      hidePassword: "Hide password",
      submit: "Log In",
      submitting: "Logging in...",
      fallbackError: "Could not log in. Please try again later.",
      noAccount: "Don't have a Masrofi account yet?",
      createAccount: "Create a free account",
    },
    register: {
      title: "Create Account",
      freeBadge: "100% Free",
      subtitle: "Join Masrofi and start organizing your personal and family budget in simple steps.",
      successMessage: "Account created successfully! Redirecting to initial budget setup...",
      fullNameLabel: "Full Name",
      fullNamePlaceholder: "e.g. Alex Carter",
      emailLabel: "Email Address",
      passwordLabel: "Password",
      passwordPlaceholder: "At least 6 characters",
      confirmPasswordLabel: "Confirm Password",
      confirmPasswordPlaceholder: "Re-enter your password",
      showPassword: "Show password",
      hidePassword: "Hide password",
      showConfirmPassword: "Show confirm password",
      hideConfirmPassword: "Hide confirm password",
      submit: "Create Account & Continue",
      submitting: "Creating account...",
      submitted: "Account created",
      fallbackError: "Could not create account. Please check your details and try again.",
      hasAccount: "Already have a Masrofi account?",
      loginLink: "Log In",
    },
    budgetSetup: {
      badge: "Initial Budget Setup",
      welcomePrefix: "Welcome,",
      heading: "Configure Core Budget Settings",
      subtitle:
        "Choose the primary currency for your income and expenses, along with your monthly cycle renewal day. You can change these anytime later.",
      invalidBudgetError: "Please enter a valid default budget amount greater than zero",
      saveErrorFallback: "Could not save settings. Please try again later.",
      successBanner: "Budget settings saved successfully! Redirecting to dashboard...",
      currencySectionTitle: "1. Choose Primary Currency",
      currencySectionDesc: "The currency used to track your budget, expenses, and financial reports",
      currencyGroupLabel: "Select currency",
      renewalSectionTitle: "2. Monthly Cycle Renewal Day",
      renewalSectionDesc: "The day each new financial cycle begins to calculate spending and balance",
      quickDaysLabel: "Popular quick options:",
      quickDays: [
        { day: 1, label: "Day 1 (Start of month)" },
        { day: 15, label: "Day 15 (Mid-month)" },
        { day: 25, label: "Day 25 (Payday)" },
        { day: 31, label: "Day 31 (End of month)" },
      ],
      selectedDayTitle: "Selected cycle renewal day:",
      selectedDayHint: "Pick any day from 1 to 31 of the calendar month",
      prevDay: "Previous day",
      nextDay: "Next day",
      sliderAria: "Budget renewal day slider",
      sliderStart: "1 (Start)",
      sliderEnd: "31 (End)",
      cycleExplainTitle: "How do budget cycles work in Masrofi?",
      cycleExplainBody1: "Your budget and expenses start counting on day ",
      cycleExplainBody2: " of each calendar month and close right before the next cycle begins.",
      cycleExplainNote1: "Important note: In months without that day (e.g., choosing day 31 in February or a 30-day month), the cycle automatically renews on ",
      cycleExplainNote2: "the last day",
      cycleExplainNote3: " of that month.",
      defaultBudgetTitle: "3. Default Monthly Budget",
      defaultBudgetDesc: "The spending plan allocated for your active cycle and upcoming cycles",
      quickBudgetsLabel: "Quick budget presets:",
      customBudgetLabel: "Custom budget amount (or enter any value):",
      defaultBudgetExplainTitle: "How is the default budget applied?",
      defaultBudgetExplainBody1: "This amount applies immediately to your ",
      defaultBudgetExplainBody2: "current active cycle",
      defaultBudgetExplainBody3: " and serves as the default for every ",
      defaultBudgetExplainBody4: "future cycle",
      defaultBudgetExplainNote:
        "You can adjust any individual cycle budget independently at any time without affecting your default or other cycles.",
      saving: "Saving settings & continuing...",
      savedRedirecting: "Saved! Redirecting...",
      saveAndContinue: "Save Settings & Continue",
      logout: "Log out",
    },
  },
  ar: {
    layout: {
      footerCopyright: "جميع الحقوق محفوظة © 2026 — مصروفي (Masrofi)",
    },
    validation: {
      emailRequired: "يرجى إدخال البريد الإلكتروني",
      emailInvalid: "صيغة البريد الإلكتروني غير صالحة",
      passwordRequired: "يرجى إدخال كلمة المرور",
      nameMin: "الاسم يجب أن يتكون من حرفين على الأقل",
      nameMax: "الاسم يجب ألا يتجاوز 50 حرفًا",
      passwordMin: "كلمة المرور يجب أن تتكون من 6 أحرف على الأقل",
      passwordMax: "كلمة المرور يجب ألا تتجاوز 100 حرف",
      confirmRequired: "يرجى تأكيد كلمة المرور",
      passwordsMismatch: "كلمتا المرور غير متطابقتين",
      currencyInvalid: "يرجى اختيار عملة صالحة (ILS, USD, JOD, EUR)",
      renewalDayNumber: "يوم التجديد يجب أن يكون رقمًا صالحًا",
      renewalDayInt: "يوم التجديد يجب أن يكون رقمًا صحيحًا",
      renewalDayRange: "يوم التجديد يجب أن يكون بين 1 و 31",
    },
    contextErrors: {
      loginRequiredSetup: "يجب تسجيل الدخول لإتمام إعداد الميزانية",
      loginRequiredBudget: "يجب تسجيل الدخول لتحديث الميزانية",
      loginRequiredProfile: "يجب تسجيل الدخول لتحديث الملف الشخصي",
    },
    login: {
      title: "تسجيل الدخول",
      secureBadge: "حساب آمن",
      subtitle: "أهلاً بك مجدداً في مصروفي! أدخل بيانات حسابك للمتابعة إلى لوحة التحكم",
      emailLabel: "البريد الإلكتروني",
      passwordLabel: "كلمة المرور",
      showPassword: "إظهار كلمة المرور",
      hidePassword: "إخفاء كلمة المرور",
      submit: "تسجيل الدخول",
      submitting: "جاري تسجيل الدخول...",
      fallbackError: "تعذر تسجيل الدخول، يرجى المحاولة لاحقاً",
      noAccount: "ليس لديك حساب على مصروفي بعد؟",
      createAccount: "إنشاء حساب جديد",
    },
    register: {
      title: "إنشاء حساب جديد",
      freeBadge: "مجاني بالكامل",
      subtitle: "انضم إلى مصروفي وابدأ تنظيم ميزانيتك الشخصية والعائلية بخطوات بسيطة",
      successMessage: "تم إنشاء حسابك بنجاح! جاري الانتقال إلى إعداد الميزانية الأولية...",
      fullNameLabel: "الاسم الكامل",
      fullNamePlaceholder: "مثال: أحمد عبد الله",
      emailLabel: "البريد الإلكتروني",
      passwordLabel: "كلمة المرور",
      passwordPlaceholder: "6 أحرف على الأقل",
      confirmPasswordLabel: "تأكيد كلمة المرور",
      confirmPasswordPlaceholder: "أعد إدخال كلمة المرور",
      showPassword: "إظهار كلمة المرور",
      hidePassword: "إخفاء كلمة المرور",
      showConfirmPassword: "إظهار تأكيد كلمة المرور",
      hideConfirmPassword: "إخفاء تأكيد كلمة المرور",
      submit: "إنشاء الحساب والمتابعة",
      submitting: "جاري إنشاء الحساب...",
      submitted: "تم الإنشاء بنجاح",
      fallbackError: "تعذر إنشاء الحساب، يرجى التحقق من البيانات والمحاولة مجدداً",
      hasAccount: "لديك حساب بالفعل على مصروفي؟",
      loginLink: "تسجيل الدخول",
    },
    budgetSetup: {
      badge: "الإعداد الأولي للميزانية",
      welcomePrefix: "مرحباً بك،",
      heading: "ضبط إعدادات الميزانية الأساسية",
      subtitle:
        "حدد العملة المعتمدة لدخلك ومصروفاتك، بالإضافة إلى يوم تجديد دورتك المالية الشهرية. يمكنك لاحقاً تعديل هذه الإعدادات في أي وقت.",
      invalidBudgetError: "يرجى إدخال مبلغ ميزانية افتراضي صحيح أكبر من الصفر",
      saveErrorFallback: "تعذر حفظ الإعدادات، يرجى المحاولة لاحقاً",
      successBanner: "تم حفظ إعدادات الميزانية بنجاح! جاري التوجيه إلى لوحة التحكم...",
      currencySectionTitle: "1. اختر العملة المعتمدة",
      currencySectionDesc: "العملة التي سيتم بها تسجيل الميزانية والمصروفات والتقارير",
      currencyGroupLabel: "اختيار العملة",
      renewalSectionTitle: "2. يوم تجديد دورة الميزانية الشهرية",
      renewalSectionDesc: "اليوم الذي تبدأ فيه دورة مالية جديدة لحساب المصاريف والمتبقي",
      quickDaysLabel: "خيارات شائعة وسريعة:",
      quickDays: [
        { day: 1, label: "اليوم 1 (بداية الشهر)" },
        { day: 15, label: "اليوم 15 (منتصف الشهر)" },
        { day: 25, label: "اليوم 25 (رواتب)" },
        { day: 31, label: "اليوم 31 (نهاية الشهر)" },
      ],
      selectedDayTitle: "اليوم المحدد لتجديد الدورة:",
      selectedDayHint: "اختر أي يوم من 1 إلى 31 من الشهر التقويمي",
      prevDay: "اليوم السابق",
      nextDay: "اليوم التالي",
      sliderAria: "شريط تمرير يوم تجديد الميزانية",
      sliderStart: "1 (أول الشهر)",
      sliderEnd: "31 (نهاية الشهر)",
      cycleExplainTitle: "كيف تعمل دورة الميزانية في مصروفي؟",
      cycleExplainBody1: "يبدأ حساب ميزانيتك ومصروفاتك في اليوم ",
      cycleExplainBody2: " من كل شهر ميلادي وينتهي قبل بدء الدورة التالية.",
      cycleExplainNote1: "ملاحظة مهمة: في الأشهر التي لا تحتوي على هذا اليوم (مثلاً في حال اختيار يوم 31 في شهر فبراير المكون من 28 أو 29 يومًا، أو الأشهر ذات الـ 30 يومًا)، ستتجدد الدورة تلقائيًا في ",
      cycleExplainNote2: "اليوم الأخير",
      cycleExplainNote3: " من ذلك الشهر.",
      defaultBudgetTitle: "3. الميزانية الشهرية الافتراضية",
      defaultBudgetDesc: "المبلغ المالي المخصص كخطة إنفاق لدورتك الشهرية الحالية والدورات المستقبلية",
      quickBudgetsLabel: "مبالغ ميزانية شائعة وسريعة:",
      customBudgetLabel: "مبلغ الميزانية المخصص (أو أدخل مبلغاً مخصصاً):",
      defaultBudgetExplainTitle: "كيف يتم تطبيق الميزانية الافتراضية؟",
      defaultBudgetExplainBody1: "سيتم اعتماد هذا المبلغ لميزانية ",
      defaultBudgetExplainBody2: "الدورة النشطة الحالية",
      defaultBudgetExplainBody3: " فوراً، وسيكون القيمة الافتراضية لأي ",
      defaultBudgetExplainBody4: "دورة قادمة",
      defaultBudgetExplainNote:
        "يمكنك في أي وقت تعديل ميزانية دورة معينة بشكل مستقل دون المساس بالميزانية الافتراضية أو الدورات الأخرى.",
      saving: "جاري حفظ الإعدادات والمتابعة...",
      savedRedirecting: "تم الحفظ! جاري الانتقال...",
      saveAndContinue: "حفظ الإعدادات والمتابعة",
      logout: "تسجيل الخروج",
    },
  },
};
