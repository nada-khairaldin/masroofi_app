import type { AppLocale } from "../types";

export interface ReportsCopy {
  queryErrors: {
    loginRequired: string;
    loginRequiredShort: string;
  };
  page: {
    fallbackLabel: string;
    errorTitle: string;
    errorFallback: string;
    retry: string;
  };
  header: {
    title: string;
    subtitle: string;
    currencyPrefix: string;
    refreshTitle: string;
    refresh: string;
  };
  periodSelector: {
    today: string;
    thisWeek: string;
    thisMonth: string;
    currentCycle: string;
    cyclePrefix: string;
    previousCycles: string;
    choosePreviousCycle: string;
    loadingCycles: string;
    noPreviousCycles: string;
    budgetLabel: string;
    currentBadge: string;
    customSelected: (start: string, end: string) => string;
    customRange: string;
  };
  customModal: {
    title: string;
    description: string;
    missingDates: string;
    invalidOrder: string;
    quickPresets: string;
    last7: string;
    last14: string;
    last30: string;
    last90: string;
    fromDate: string;
    toDate: string;
    cancel: string;
    apply: string;
  };
  filters: {
    title: string;
    resetFilters: string;
    categoryLabel: string;
    allCategories: string;
    uncategorized: string;
    minAmount: string;
    minPlaceholder: string;
    maxAmount: string;
    maxPlaceholder: string;
    sortByLabel: string;
    sortDate: string;
    sortAmount: string;
    orderDesc: string;
    orderAsc: string;
  };
  summaryCards: {
    comparedTo: (pct: string, label: string) => string;
    totalSpending: string;
    transactionsCount: string;
    previousTransactionsHint: (count: number, label: string) => string;
    averageTransaction: string;
    averageHint: string;
    highestExpense: string;
    minExpenseHint: (amount: string) => string;
    withinPeriodHint: string;
  };
  cycleMetrics: {
    title: string;
    subtitle: string;
    exceededBadge: (amount: string) => string;
    withinLimitBadge: (pct: number) => string;
    consumptionRate: string;
    allocatedBudget: string;
    actualSpent: string;
    deficitLabel: string;
    remainingLabel: string;
  };
  comparisonCard: {
    title: string;
    subtitlePrefix: string;
    decreased: (pct: number) => string;
    increased: (pct: number) => string;
    unchanged: string;
    currentPeriodSpending: string;
    previousPeriodPrefix: string;
    savedMessage: (amount: string) => string;
    increasedMessage: (amount: string) => string;
    unchangedMessage: string;
    comparisonRange: (start: string, end: string, count: number) => string;
  };
  categoryBreakdown: {
    amountLabel: string;
    shareLabel: string;
    countLabel: string;
    title: string;
    subtitleEmpty: string;
    emptyTitle: string;
    emptyDesc: string;
    subtitleWithData: (count: number, total: string) => string;
    initializing: string;
    totalCenter: string;
    deletedTag: string;
    archivedTag: string;
    transactionsSummary: (count: number, pct: number) => string;
  };
  spendingOverTime: {
    txSingular: string;
    txPlural: string;
    dayInterval: string;
    weekInterval: string;
    monthInterval: string;
    title: string;
    subtitle: string;
    empty: string;
    initializing: string;
  };
  expensesList: {
    title: string;
    subtitleEmpty: string;
    empty: string;
    titleWithCount: (count: number) => string;
    subtitleWithData: string;
    manageAll: string;
    noDescription: string;
  };
}

export const REPORTS_COPY: Record<AppLocale, ReportsCopy> = {
  en: {
    queryErrors: {
      loginRequired: "Please log in to view reports",
      loginRequiredShort: "Please log in",
    },
    page: {
      fallbackLabel: "Financial Reports",
      errorTitle: "Could not load report data",
      errorFallback: "An unexpected error occurred while connecting to the server.",
      retry: "Retry",
    },
    header: {
      title: "Financial Reports & Analytics",
      subtitle: "Detailed expense analysis and spending patterns based on real transactions",
      currencyPrefix: "Currency:",
      refreshTitle: "Refresh data",
      refresh: "Refresh",
    },
    periodSelector: {
      today: "Today",
      thisWeek: "This Week",
      thisMonth: "Calendar Month",
      currentCycle: "Current Budget Cycle",
      cyclePrefix: "Cycle:",
      previousCycles: "Past Cycles",
      choosePreviousCycle: "Select a past budget cycle:",
      loadingCycles: "Loading cycles...",
      noPreviousCycles: "No past budget cycles recorded",
      budgetLabel: "Budget:",
      currentBadge: "(Current)",
      customSelected: (start, end) => `Custom (${start} to ${end})`,
      customRange: "Custom Range...",
    },
    customModal: {
      title: "Select Custom Date Range",
      description: "Pick start and end dates to calculate the financial report for your range",
      missingDates: "Please select both start and end dates",
      invalidOrder: "Start date must be before or equal to end date",
      quickPresets: "Quick ranges:",
      last7: "Last 7 days",
      last14: "Last 14 days",
      last30: "Last 30 days",
      last90: "Last 3 months (90 days)",
      fromDate: "From Date:",
      toDate: "To Date:",
      cancel: "Cancel",
      apply: "Apply Range",
    },
    filters: {
      title: "Filter & Sort Data",
      resetFilters: "Reset Filters",
      categoryLabel: "Category:",
      allCategories: "All Categories",
      uncategorized: "Uncategorized",
      minAmount: "Minimum Amount:",
      minPlaceholder: "e.g. 50",
      maxAmount: "Maximum Amount:",
      maxPlaceholder: "e.g. 500",
      sortByLabel: "Sort by:",
      sortDate: "Date",
      sortAmount: "Amount",
      orderDesc: "Descending (Highest/Newest)",
      orderAsc: "Ascending (Lowest/Oldest)",
    },
    summaryCards: {
      comparedTo: (pct, label) => `${pct}% vs ${label}`,
      totalSpending: "Total Spending",
      transactionsCount: "Transactions",
      previousTransactionsHint: (count, label) => `${count} transactions in ${label}`,
      averageTransaction: "Average Expense",
      averageHint: "Total spending divided by transactions",
      highestExpense: "Highest Expense",
      minExpenseHint: (amount) => `Lowest expense: ${amount}`,
      withinPeriodHint: "Within selected period",
    },
    cycleMetrics: {
      title: "Budget Cycle Metrics",
      subtitle: "Spending metrics specific to this selected budget cycle",
      exceededBadge: (amount) => `Exceeded budget by ${amount}`,
      withinLimitBadge: (pct) => `Within budget (${pct}%)`,
      consumptionRate: "Budget Consumption:",
      allocatedBudget: "Allocated Cycle Budget",
      actualSpent: "Actual Recorded Spend",
      deficitLabel: "Deficit / Over Budget",
      remainingLabel: "Remaining Balance",
    },
    comparisonCard: {
      title: "Comparison vs Previous Period",
      subtitlePrefix: "Comparing spending with ",
      decreased: (pct) => `Down ${pct}%`,
      increased: (pct) => `Up ${pct}%`,
      unchanged: "No change",
      currentPeriodSpending: "Current Period",
      previousPeriodPrefix: "",
      savedMessage: (amount) => `You saved ${amount} compared to the previous period!`,
      increasedMessage: (amount) => `Spending increased by ${amount}`,
      unchangedMessage: "Spending pace matches the previous period exactly",
      comparisonRange: (start, end, count) =>
        `Comparison period: ${start} to ${end} (${count} transactions)`,
    },
    categoryBreakdown: {
      amountLabel: "Amount:",
      shareLabel: "Share of total:",
      countLabel: "Transactions:",
      title: "Spending by Category",
      subtitleEmpty: "Spending share for each category",
      emptyTitle: "No expenses recorded",
      emptyDesc: "No expenses were recorded in this period to display category breakdown.",
      subtitleWithData: (count, total) => `${count} categories totaling ${total}`,
      initializing: "Preparing chart...",
      totalCenter: "Total",
      deletedTag: "Deleted",
      archivedTag: "Archived",
      transactionsSummary: (count, pct) => `${count} entries (${pct}%)`,
    },
    spendingOverTime: {
      txSingular: "transaction",
      txPlural: "transactions",
      dayInterval: "Daily",
      weekInterval: "Weekly",
      monthInterval: "Monthly",
      title: "Spending Over Time",
      subtitle: "Expense trajectory across the selected period",
      empty: "No spending data available for this range",
      initializing: "Preparing chart...",
    },
    expensesList: {
      title: "Period Transactions",
      subtitleEmpty: "Top expenses matching current report criteria",
      empty: "No transactions recorded for this range and filters.",
      titleWithCount: (count) => `Period Transactions (${count})`,
      subtitleWithData: "Sample of expenses matching active filters and sort",
      manageAll: "Manage All Expenses",
      noDescription: "Expense without description",
    },
  },
  ar: {
    queryErrors: {
      loginRequired: "يرجى تسجيل الدخول لعرض التقارير",
      loginRequiredShort: "يرجى تسجيل الدخول",
    },
    page: {
      fallbackLabel: "التقارير المالية",
      errorTitle: "تعذر تحميل بيانات التقرير",
      errorFallback: "حدث خطأ غير متوقع أثناء الاتصال بالخادم.",
      retry: "إعادة المحاولة",
    },
    header: {
      title: "التقارير المالية والتحليلات",
      subtitle: "تحليل تفصيلي للنفقات والأنماط المالية بناءً على البيانات الفعلية",
      currencyPrefix: "العملة:",
      refreshTitle: "تحديث البيانات",
      refresh: "تحديث",
    },
    periodSelector: {
      today: "اليوم",
      thisWeek: "هذا الأسبوع",
      thisMonth: "هذا الشهر التقويمي",
      currentCycle: "دورة الميزانية الحالية",
      cyclePrefix: "دورة:",
      previousCycles: "دورات سابقة",
      choosePreviousCycle: "اختر دورة ميزانية سابقة:",
      loadingCycles: "جاري تحميل الدورات...",
      noPreviousCycles: "لا توجد دورات ميزانية سابقة مسجلة",
      budgetLabel: "الميزانية:",
      currentBadge: "(الدورة الحالية)",
      customSelected: (start, end) => `مخصص (${start} إلى ${end})`,
      customRange: "نطاق مخصص...",
    },
    customModal: {
      title: "تحديد نطاق زمني مخصص",
      description: "اختر تاريخ البداية والنهاية لحساب التقرير المالي للفترة المحددة",
      missingDates: "يرجى تحديد تاريخي البداية والنهاية",
      invalidOrder: "تاريخ البداية يجب أن يكون قبل أو يساوي تاريخ النهاية",
      quickPresets: "فترات سريعة:",
      last7: "آخر 7 أيام",
      last14: "آخر 14 يوم",
      last30: "آخر 30 يوم",
      last90: "آخر 3 أشهر (90 يوم)",
      fromDate: "من تاريخ:",
      toDate: "إلى تاريخ:",
      cancel: "إلغاء",
      apply: "تطبيق النطاق",
    },
    filters: {
      title: "تصفية وفرز البيانات",
      resetFilters: "إعادة تعيين الفلاتر",
      categoryLabel: "التصنيف:",
      allCategories: "جميع التصنيفات",
      uncategorized: "بدون تصنيف (غير مصنف)",
      minAmount: "الحد الأدنى للمبلغ:",
      minPlaceholder: "مثال: 50",
      maxAmount: "الحد الأقصى للمبلغ:",
      maxPlaceholder: "مثال: 500",
      sortByLabel: "الترتيب حسب:",
      sortDate: "التاريخ",
      sortAmount: "المبلغ",
      orderDesc: "تنازلي (الأعلى/الأحدث)",
      orderAsc: "تصاعدي (الأقل/الأقدم)",
    },
    summaryCards: {
      comparedTo: (pct, label) => `${pct}% مقارنة بـ ${label}`,
      totalSpending: "إجمالي الإنفاق",
      transactionsCount: "عدد المعاملات",
      previousTransactionsHint: (count, label) => `${count} معاملة في ${label}`,
      averageTransaction: "متوسط المعاملة",
      averageHint: "إجمالي الإنفاق مقسوماً على عدد المعاملات",
      highestExpense: "أعلى معاملة مسجلة",
      minExpenseHint: (amount) => `أدنى نفقة: ${amount}`,
      withinPeriodHint: "ضمن الفترة المحددة",
    },
    cycleMetrics: {
      title: "ميزانية الدورة المالية",
      subtitle: "مؤشرات الإنفاق المخصصة لهذه الدورة المحددة فقط",
      exceededBadge: (amount) => `تم تجاوز الميزانية بمقدار ${amount}`,
      withinLimitBadge: (pct) => `ضمن سقف الميزانية (${pct}%)`,
      consumptionRate: "نسبة استهلاك الميزانية:",
      allocatedBudget: "الميزانية المخصصة للدورة",
      actualSpent: "الإنفاق الفعلي المسجل",
      deficitLabel: "مبلغ العجز / التجاوز",
      remainingLabel: "المبلغ المتبقي للإنفاق",
    },
    comparisonCard: {
      title: "مقارنة مع الفترة السابقة",
      subtitlePrefix: "مقارنة الإنفاق مع ",
      decreased: (pct) => `انخفاض ${pct}%`,
      increased: (pct) => `ارتفاع ${pct}%`,
      unchanged: "لا يوجد تغيير",
      currentPeriodSpending: "إنفاق الفترة الحالية",
      previousPeriodPrefix: "إنفاق ",
      savedMessage: (amount) => `وفرت ${amount} مقارنة بالفترة السابقة!`,
      increasedMessage: (amount) => `زيادة في الإنفاق بمقدار ${amount}`,
      unchangedMessage: "معدل الإنفاق مطابق تماماً للفترة السابقة",
      comparisonRange: (start, end, count) =>
        `فترة المقارنة: ${start} إلى ${end} (${count} معاملة)`,
    },
    categoryBreakdown: {
      amountLabel: "المبلغ:",
      shareLabel: "النسبة من الإجمالي:",
      countLabel: "عدد المعاملات:",
      title: "توزيع النفقات حسب التصنيف",
      subtitleEmpty: "نسبة إنفاق كل فئة وتصنيف مالي",
      emptyTitle: "لا توجد نفقات مسجلة",
      emptyDesc: "لم يتم تسجيل أي مصروفات في الفترة المحددة لعرض توزيع التصنيفات.",
      subtitleWithData: (count, total) => `توزيع ${count} تصنيفات بإجمالي ${total}`,
      initializing: "جاري تجهيز الرسم البياني...",
      totalCenter: "الإجمالي",
      deletedTag: "محذوف سابقاً",
      archivedTag: "مؤرشف",
      transactionsSummary: (count, pct) => `${count} معاملة (${pct}%)`,
    },
    spendingOverTime: {
      txSingular: "معاملة",
      txPlural: "معاملات",
      dayInterval: "تجميع يومي",
      weekInterval: "تجميع أسبوعي",
      monthInterval: "تجميع شهري",
      title: "مسار الإنفاق عبر الزمن",
      subtitle: "تطور حجم المصروفات على مدار الفترة المحددة",
      empty: "لا توجد بيانات إنفاق متاحة لهذا النطاق",
      initializing: "جاري تجهيز الرسم البياني...",
    },
    expensesList: {
      title: "معاملات الفترة",
      subtitleEmpty: "أهم المصروفات المسجلة ضمن معايير التقرير الحالية",
      empty: "لا توجد معاملات مسجلة في هذا النطاق والفلاتر المحددة.",
      titleWithCount: (count) => `معاملات الفترة (${count})`,
      subtitleWithData: "عرض عينة من أهم المصروفات المسجلة وفق معايير التصفية والفرز",
      manageAll: "إدارة كافة المصروفات",
      noDescription: "مصروف بدون وصف",
    },
  },
};
