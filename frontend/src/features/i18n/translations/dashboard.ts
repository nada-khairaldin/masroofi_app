import type { AppLocale } from "../types";

export interface DashboardCopy {
  page: {
    loadingAria: string;
    errorTitle: string;
    errorFallback: string;
    retry: string;
    onboardingTitle: string;
    onboardingDesc: string;
    setBudgetNow: string;
    addFirstExpense: string;
    exceededTitle: (pct: string) => string;
    exceededFallback: (amount: string) => string;
    criticalTitle: (pct: string) => string;
    criticalFallback: (amount: string) => string;
    approachingTitle: (pct: string) => string;
    approachingFallback: (amount: string) => string;
    title: string;
    currentCycleFallback: string;
    previousCycleFallback: string;
    periodHintPrefix: string;
    selectedPeriodFallback: string;
    cycleBudgetTitle: string;
    editBtn: string;
    editBtnTitle: string;
    previousCycleBadge: string;
    cycleBudgetCurrentHint: string;
    cycleBudgetPreviousHint: string;
    totalExpensesTitle: string;
    totalExpensesHint: string;
    badgeExceeded: string;
    badgeCritical: string;
    badgeApproaching: string;
    badgeWithinLimit: string;
    deficitTitle: string;
    remainingTitle: string;
    deficitHint: (amount: string) => string;
    remainingHint: string;
    deficitBadge: string;
    surplusBadge: string;
    healthTitle: string;
    healthOptimal: string;
    healthWarning: string;
    healthCritical: string;
    healthExceeded: string;
    healthNoLimit: string;
    healthBadgeNormal: string;
    healthBadgeWarning: string;
    healthBadgeDanger: string;
    healthBadgeNone: string;
    healthDefaultHint: string;
  };
  periodSelector: {
    ariaLabel: string;
    currentDefault: string;
    previousDefault: string;
  };
  quickActions: {
    addExpense: string;
    categories: string;
    reports: string;
  };
  spendingChart: {
    title: string;
    subtitlePrefix: string;
    initializing: string;
    emptyTitle: string;
    emptyDesc: string;
  };
  categoryList: {
    title: string;
    activeCount: (count: number) => string;
    subtitle: string;
    emptyTitle: string;
    emptyDesc: string;
    badgeExceeded: (pct: string) => string;
    badgeCritical: (pct: string) => string;
    badgeWarning: (pct: string) => string;
    badgeNormal: (pct: string) => string;
    badgeNoLimit: string;
    limitLabel: (amount: string) => string;
    noLimitText: string;
    progressAria: (name: string) => string;
    exceededBy: (amount: string) => string;
    remainingLabel: (amount: string) => string;
  };
  recentExpenses: {
    title: string;
    subtitle: string;
    viewAll: string;
    empty: string;
  };
  editCycleModal: {
    title: string;
    description: string;
    scopeTitle: string;
    scopeLine1Prefix: string;
    scopeLine1Bold: string;
    scopeLine2Prefix: string;
    scopeLine2Bold: string;
    scopeLine2Suffix: string;
    scopeLine3: string;
    presetsLabel: string;
    inputLabel: string;
    invalidAmount: string;
    loginRequired: string;
    errorFallback: string;
    success: string;
    cancel: string;
    saving: string;
    saved: string;
    submit: string;
  };
  editDefaultModal: {
    title: string;
    description: string;
    scopeTitle: string;
    scopeLine1Prefix: string;
    scopeLine1Bold: string;
    scopeLine1Suffix: string;
    scopeLine2Prefix: string;
    scopeLine2Bold: string;
    scopeLine2Suffix: string;
    scopeLine3Prefix: string;
    scopeLine3Bold: string;
    scopeLine3Suffix: string;
    presetsLabel: string;
    inputLabel: string;
    invalidAmount: string;
    errorFallback: string;
    success: string;
    cancel: string;
    saving: string;
    saved: string;
    submit: string;
  };
  thresholds: {
    defaultEntity: string;
    exceeded: (entity: string, symbol: string, amount: string) => string;
    critical: (pct: number, entity: string, symbol: string, remaining: string) => string;
    approaching: (pct: number, entity: string, symbol: string, remaining: string) => string;
  };
  queryLoginRequired: string;
}

export const DASHBOARD_COPY: Record<AppLocale, DashboardCopy> = {
  en: {
    page: {
      loadingAria: "Loading dashboard",
      errorTitle: "Could not load dashboard data",
      errorFallback: "An unexpected error occurred while fetching data from the server.",
      retry: "Retry",
      onboardingTitle: "Welcome to Masrofi! Set up your budget",
      onboardingDesc:
        "No recurring budget cycle has been configured yet. Set your monthly budget and renewal day to unlock accurate analytics and smart alerts.",
      setBudgetNow: "Set Budget Now",
      addFirstExpense: "Add First Expense",
      exceededTitle: (pct) => `Important Notice: You exceeded your budget (${pct}%)!`,
      exceededFallback: (amount) =>
        `Budget exceeded by ${amount}. Review your recent expenses to keep spending under control.`,
      criticalTitle: (pct) => `Critical Warning: Budget consumption reached ${pct}%!`,
      criticalFallback: (amount) =>
        `Very little budget remaining (${amount}). Consider pacing expenses until the cycle renews.`,
      approachingTitle: (pct) => `Approaching Limit: Budget usage reached ${pct}%`,
      approachingFallback: (amount) =>
        `You are close to exhausting this cycle's budget. Remaining available: ${amount}.`,
      title: "Dashboard",
      currentCycleFallback: "Current Cycle",
      previousCycleFallback: "Previous Cycle",
      periodHintPrefix: "Detailed tracking of budget, expenses, and balance during ",
      selectedPeriodFallback: "the selected period",
      cycleBudgetTitle: "Cycle Budget",
      editBtn: "Edit",
      editBtnTitle: "Edit this cycle's budget only",
      previousCycleBadge: "Previous Cycle",
      cycleBudgetCurrentHint: "Approved budget for the active cycle",
      cycleBudgetPreviousHint: "Recorded budget for the previous cycle",
      totalExpensesTitle: "Total Expenses",
      totalExpensesHint: "Total spending recorded during the cycle",
      badgeExceeded: "Over Budget",
      badgeCritical: "Critical (95%+)",
      badgeApproaching: "High Usage (85%+)",
      badgeWithinLimit: "On Track",
      deficitTitle: "Budget Deficit",
      remainingTitle: "Remaining Budget",
      deficitHint: (amount) => `Over budget by ${amount}`,
      remainingHint: "Available balance until cycle ends",
      deficitBadge: "Over Budget",
      surplusBadge: "Available",
      healthTitle: "Overall Status",
      healthOptimal: "Healthy & On Track",
      healthWarning: "Approaching Limit",
      healthCritical: "Critical Level",
      healthExceeded: "Budget Exceeded",
      healthNoLimit: "No Limit Set",
      healthBadgeNormal: "On Track",
      healthBadgeWarning: "Near Limit",
      healthBadgeDanger: "Active Alert",
      healthBadgeNone: "Unset",
      healthDefaultHint: "Current consumption pace aligns well with your cycle",
    },
    periodSelector: {
      ariaLabel: "Select budget cycle",
      currentDefault: "Current Cycle",
      previousDefault: "Previous Cycle",
    },
    quickActions: {
      addExpense: "Add Expense",
      categories: "Categories",
      reports: "Reports",
    },
    spendingChart: {
      title: "Daily Spending Distribution",
      subtitlePrefix: "Daily expense pace during ",
      initializing: "Initializing chart...",
      emptyTitle: "No expenses recorded for chart display",
      emptyDesc:
        "Your daily spending pace will appear here automatically as soon as you log expenses in this cycle.",
    },
    categoryList: {
      title: "Category Spending & Limits",
      activeCount: (count) => `${count} active`,
      subtitle: "Track financial limits allocated to each category in this cycle",
      emptyTitle: "No active categories yet",
      emptyDesc: "Create categories on the Categories page to monitor spending limits.",
      badgeExceeded: (pct) => `Exceeded (${pct}%)`,
      badgeCritical: (pct) => `Critical (${pct}%)`,
      badgeWarning: (pct) => `Near Limit (${pct}%)`,
      badgeNormal: (pct) => `On Track (${pct}%)`,
      badgeNoLimit: "No limit",
      limitLabel: (amount) => `Limit: ${amount}`,
      noLimitText: "No limit configured",
      progressAria: (name) => `${name} spending progress`,
      exceededBy: (amount) => `Exceeded by ${amount}`,
      remainingLabel: (amount) => `Remaining: ${amount}`,
    },
    recentExpenses: {
      title: "Recent Transactions",
      subtitle: "Latest financial activity logged in this cycle",
      viewAll: "View All",
      empty: "No expenses recorded for this period yet.",
    },
    editCycleModal: {
      title: "Edit Current Cycle Budget Only",
      description: "Customize a one-off budget for the active cycle without changing your defaults",
      scopeTitle: "Independent Active Cycle Scope:",
      scopeLine1Prefix: "This change ",
      scopeLine1Bold: "applies exclusively to the active cycle",
      scopeLine2Prefix: "It will NOT alter your ",
      scopeLine2Bold: "default budget",
      scopeLine2Suffix: ", nor affect completed or future cycles.",
      scopeLine3: "All expenses already logged in this cycle remain completely preserved.",
      presetsLabel: "Quick presets:",
      inputLabel: "Current cycle budget:",
      invalidAmount: "Please enter a valid budget amount greater than zero",
      loginRequired: "Please log in to apply changes",
      errorFallback: "Could not update cycle budget. Please try again later.",
      success: "Current cycle budget updated successfully!",
      cancel: "Cancel",
      saving: "Saving...",
      saved: "Saved!",
      submit: "Update This Cycle",
    },
    editDefaultModal: {
      title: "Edit Default Monthly Budget",
      description: "Set the automatic default budget amount for cycles in your account",
      scopeTitle: "Impact of Updating Default Budget:",
      scopeLine1Prefix: "1. Updates your ",
      scopeLine1Bold: "current active cycle",
      scopeLine1Suffix: " immediately with this amount.",
      scopeLine2Prefix: "2. Automatically applies to all ",
      scopeLine2Bold: "future cycles",
      scopeLine2Suffix: " when created.",
      scopeLine3Prefix: "3. Past completed cycles ",
      scopeLine3Bold: "will not be affected",
      scopeLine3Suffix: " and keep their historical records.",
      presetsLabel: "Quick presets:",
      inputLabel: "New default monthly budget:",
      invalidAmount: "Please enter a valid budget amount greater than zero",
      errorFallback: "Could not update default budget. Please try again later.",
      success: "Default budget and active cycle updated successfully!",
      cancel: "Cancel",
      saving: "Saving...",
      saved: "Saved!",
      submit: "Save Default Budget",
    },
    thresholds: {
      defaultEntity: "Budget",
      exceeded: (entity, symbol, amount) => `${entity} exceeded by ${symbol} ${amount}`,
      critical: (pct, entity, symbol, remaining) =>
        `${pct}% of ${entity} used, only ${symbol} ${remaining} left (critical).`,
      approaching: (pct, entity, symbol, remaining) =>
        `${pct}% of ${entity} used, ${symbol} ${remaining} remaining (near limit).`,
    },
    queryLoginRequired: "Please log in to view dashboard",
  },
  ar: {
    page: {
      loadingAria: "جاري تحميل لوحة التحكم",
      errorTitle: "تعذر تحميل بيانات لوحة التحكم",
      errorFallback: "حدث خطأ غير متوقع أثناء جلب البيانات من الخادم.",
      retry: "إعادة المحاولة",
      onboardingTitle: "مرحباً بك في مصروفي! ابدأ بتحديد ميزانيتك",
      onboardingDesc:
        "لم يتم إعداد ميزانية دورية لحسابك بعد. حدد ميزانيتك الشهرية وتاريخ تجديد الدورة لتفعيل التحليلات المالية الدقيقة والتنبيهات الذكية.",
      setBudgetNow: "تعيين الميزانية الآن",
      addFirstExpense: "إضافة أول مصروف",
      exceededTitle: (pct) => `تنبيه هام: لقد تجاوزت الميزانية المحددة بنسبة ${pct}%!`,
      exceededFallback: (amount) =>
        `تم تجاوز سقف الميزانية بمقدار ${amount}. يرجى مراجعة المصروفات لضبط النفقات.`,
      criticalTitle: (pct) => `تحذير حرج: استهلاك الميزانية وصل إلى ${pct}%!`,
      criticalFallback: (amount) =>
        `المتبقي من الميزانية قليل جداً (${amount}). يوصى بترشيد الصرف حتى نهاية الدورة.`,
      approachingTitle: (pct) => `تنبيه اقتراب من الحد: استهلاك الميزانية بلغ ${pct}%`,
      approachingFallback: (amount) =>
        `لقد قاربت على استنفاذ ميزانية هذه الدورة. المتبقي متاح: ${amount}.`,
      title: "لوحة التحكم",
      currentCycleFallback: "الدورة الحالية",
      previousCycleFallback: "الدورة السابقة",
      periodHintPrefix: "متابعة دقيقة للميزانية، المصروفات، والمتبقي خلال ",
      selectedPeriodFallback: "الفترة المحددة",
      cycleBudgetTitle: "ميزانية الدورة",
      editBtn: "تعديل",
      editBtnTitle: "تعديل ميزانية هذه الدورة فقط",
      previousCycleBadge: "دورة سابقة",
      cycleBudgetCurrentHint: "الميزانية المعتمدة للدورة النشطة الحالية",
      cycleBudgetPreviousHint: "الميزانية المسجلة للدورة السابقة",
      totalExpensesTitle: "إجمالي المصروفات",
      totalExpensesHint: "مجموع الإنفاق المسجل خلال الدورة",
      badgeExceeded: "تجاوز الميزانية",
      badgeCritical: "مستوى حرج (95%+)",
      badgeApproaching: "استهلاك مرتفع (85%+)",
      badgeWithinLimit: "ضمن الخطة",
      deficitTitle: "عجز الميزانية",
      remainingTitle: "المتبقي من الميزانية",
      deficitHint: (amount) => `تجاوز بالسالب بمقدار ${amount}`,
      remainingHint: "الفائض المتاح للصرف حتى نهاية الدورة",
      deficitBadge: "عجز في الميزانية",
      surplusBadge: "فائض متاح",
      healthTitle: "حالة الميزانية العامة",
      healthOptimal: "مستقرة وممتازة",
      healthWarning: "اقتراب من السقف",
      healthCritical: "مستوى حرج جداً",
      healthExceeded: "تجاوزت الميزانية",
      healthNoLimit: "بدون سقف محدد",
      healthBadgeNormal: "ضمن الخطة",
      healthBadgeWarning: "قريب من السقف",
      healthBadgeDanger: "تنبيه نشط",
      healthBadgeNone: "غير محدد",
      healthDefaultHint: "معدل الاستهلاك الحالي يتناسب مع أيام الدورة",
    },
    periodSelector: {
      ariaLabel: "اختيار دورة الميزانية",
      currentDefault: "الدورة الحالية",
      previousDefault: "الدورة السابقة",
    },
    quickActions: {
      addExpense: "إضافة مصروف",
      categories: "التصنيفات",
      reports: "التقارير",
    },
    spendingChart: {
      title: "توزيع الإنفاق اليومي",
      subtitlePrefix: "متابعة وتيرة المصروفات اليومية خلال ",
      initializing: "جاري تهيئة الرسم البياني...",
      emptyTitle: "لا توجد حركات إنفاق لعرضها بالرسم البياني",
      emptyDesc:
        "ستظهر وتيرة إنفاقك وتوزيع المصروفات هنا تلقائيًا فور تسجيل أي حركة مالية في هذه الدورة.",
    },
    categoryList: {
      title: "إنفاق التصنيفات وسقوف الميزانية",
      activeCount: (count) => `${count} تصنيفات نشطة`,
      subtitle: "متابعة استهلاك الحدود المالية المخصصة لكل تصنيف خلال الدورة",
      emptyTitle: "لا توجد تصنيفات نشطة حاليًا",
      emptyDesc: "أضف تصنيفات جديدة من صفحة التصنيفات لمتابعة استهلاك الميزانية.",
      badgeExceeded: (pct) => `تجاوز السقف (${pct}%)`,
      badgeCritical: (pct) => `حرج (${pct}%)`,
      badgeWarning: (pct) => `قريب من السقف (${pct}%)`,
      badgeNormal: (pct) => `طبيعي (${pct}%)`,
      badgeNoLimit: "بدون سقف محدد",
      limitLabel: (amount) => `السقف: ${amount}`,
      noLimitText: "لا يوجد سقف محدد",
      progressAria: (name) => `استهلاك تصنيف ${name}`,
      exceededBy: (amount) => `تجاوز بمقدار ${amount}`,
      remainingLabel: (amount) => `المتبقي: ${amount}`,
    },
    recentExpenses: {
      title: "آخر العمليات والمصروفات",
      subtitle: "أحدث الحركات المالية المسجلة في هذه الدورة",
      viewAll: "عرض الكل",
      empty: "لا توجد مصروفات مسجلة لهذه الفترة حتى الآن.",
    },
    editCycleModal: {
      title: "تعديل ميزانية الدورة الحالية فقط",
      description: "تخصيص ميزانية استثنائية للدورة النشطة دون المساس بالإعدادات الافتراضية",
      scopeTitle: "نطاق التعديل المستقل للدورة الحالية:",
      scopeLine1Prefix: "هذا التعديل ",
      scopeLine1Bold: "يقتصر حصراً على الدورة الحالية النشطة",
      scopeLine2Prefix: "لن يغير ",
      scopeLine2Bold: "الميزانية الافتراضية",
      scopeLine2Suffix: " لحسابك، ولن يؤثر على أي دورات سابقة منتهية أو دورات مستقبلية.",
      scopeLine3: "جميع المصروفات المسجلة في هذه الدورة تظل محفوظة تماماً دون تغيير.",
      presetsLabel: "مبالغ مقترحة سريعة:",
      inputLabel: "ميزانية الدورة الحالية:",
      invalidAmount: "يرجى إدخال مبلغ ميزانية صحيح أكبر من الصفر",
      loginRequired: "يجب تسجيل الدخول لإجراء التعديل",
      errorFallback: "تعذر تعديل ميزانية الدورة، يرجى المحاولة لاحقاً",
      success: "تم تحديث ميزانية الدورة الحالية بنجاح!",
      cancel: "إلغاء",
      saving: "جاري الحفظ...",
      saved: "تم الحفظ!",
      submit: "تحديث ميزانية هذه الدورة",
    },
    editDefaultModal: {
      title: "تعديل الميزانية الشهرية الافتراضية",
      description: "تحديد المبلغ المعتمد تلقائياً لدورات الميزانية في حسابك",
      scopeTitle: "أثر تغيير الميزانية الافتراضية:",
      scopeLine1Prefix: "1. سيتم تحديث ميزانية ",
      scopeLine1Bold: "الدورة النشطة الحالية",
      scopeLine1Suffix: " فوراً بهذا المبلغ.",
      scopeLine2Prefix: "2. سيُعتمد هذا المبلغ تلقائياً لجميع ",
      scopeLine2Bold: "الدورات المستقبلية",
      scopeLine2Suffix: " عند إنشائها.",
      scopeLine3Prefix: "3. الدورات السابقة المنتهية ",
      scopeLine3Bold: "لن تتأثر",
      scopeLine3Suffix: " وستحتفظ بميزانياتها التاريخية المسجلة.",
      presetsLabel: "مبالغ مقترحة سريعة:",
      inputLabel: "الميزانية الافتراضية الجديدة:",
      invalidAmount: "يرجى إدخال مبلغ ميزانية صحيح أكبر من الصفر",
      errorFallback: "تعذر تحديث الميزانية الافتراضية، يرجى المحاولة لاحقاً",
      success: "تم تحديث الميزانية الافتراضية والدورة الحالية بنجاح!",
      cancel: "إلغاء",
      saving: "جاري الحفظ...",
      saved: "تم الحفظ!",
      submit: "حفظ الميزانية الافتراضية",
    },
    thresholds: {
      defaultEntity: "الميزانية",
      exceeded: (entity, symbol, amount) => `تم تجاوز ${entity} بمقدار ${symbol} ${amount}`,
      critical: (pct, entity, symbol, remaining) =>
        `استهلكت ${pct}% من ${entity}، والمتبقي ${symbol} ${remaining} فقط (وضع حرج).`,
      approaching: (pct, entity, symbol, remaining) =>
        `استهلكت ${pct}% من ${entity}، والمتبقي ${symbol} ${remaining} (قريب من السقف).`,
    },
    queryLoginRequired: "يرجى تسجيل الدخول لعرض لوحة التحكم",
  },
};
