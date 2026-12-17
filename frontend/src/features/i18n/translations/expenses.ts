import type { AppLocale } from "../types";

export interface ExpensesCopy {
  uncategorized: string;
  page: {
    title: string;
    totalCount: (count: number) => string;
    subtitle: string;
    addNew: string;
    errorTitle: string;
    errorFallback: string;
    retry: string;
    showingPage: (page: number, totalPages: number, total: number) => string;
    prev: string;
    next: string;
  };
  summary: {
    totalSpending: string;
    transactionsCount: string;
    transactionsUnit: string;
    averageExpense: string;
  };
  toolbar: {
    sortDateDesc: string;
    sortDateAsc: string;
    sortAmountDesc: string;
    sortAmountAsc: string;
    allCategories: string;
    uncategorizedOption: string;
    resetFiltersTitle: string;
    clearFilters: string;
    advancedFilters: string;
    advancedFiltersTitle: string;
    categoryLabel: string;
    fromDate: string;
    toDate: string;
    amountRange: string;
    minPlaceholder: string;
    maxPlaceholder: string;
    appliedFilters: string;
    selectedCategoryFallback: string;
    fromPrefix: string;
    toPrefix: string;
    amountPrefix: string;
  };
  card: {
    editAria: (cat: string) => string;
    editTitle: string;
    deleteAria: (cat: string) => string;
    deleteTitle: string;
  };
  formModal: {
    editTitle: string;
    createTitle: string;
    editDescription: string;
    createDescription: string;
    invalidAmount: string;
    dateRequired: string;
    descTooLong: string;
    errorFallback: string;
    amountLabel: string;
    categoryLabel: string;
    addCategoryLink: string;
    uncategorizedOption: string;
    limitPrefix: string;
    dateLabel: string;
    today: string;
    yesterday: string;
    descriptionLabel: string;
    optionalTag: string;
    descriptionPlaceholder: string;
    cancel: string;
    saving: string;
    saveChanges: string;
    addExpense: string;
  };
  deleteDialog: {
    title: string;
    description: string;
    errorFallback: string;
    amountLabel: string;
    categoryLabel: string;
    dateLabel: string;
    descriptionLabel: string;
    cancel: string;
    deleting: string;
    confirmDelete: string;
  };
  emptyState: {
    filteredTitle: string;
    filteredDesc: string;
    clearAllFilters: string;
    emptyTitle: string;
    emptyDesc: string;
    addFirstExpense: string;
  };
}

export const EXPENSES_COPY: Record<AppLocale, ExpensesCopy> = {
  en: {
    uncategorized: "Uncategorized",
    page: {
      title: "Expenses Log",
      totalCount: (count) => `${count} recorded`,
      subtitle: "Comprehensive tracking for daily expenses with filtering, sorting, and pagination",
      addNew: "Add Expense",
      errorTitle: "Could not load expenses data",
      errorFallback: "An error occurred while connecting to the server. Please check your connection and try again.",
      retry: "Retry",
      showingPage: (page, totalPages, total) =>
        `Showing page ${page} of ${totalPages} (${total} entries)`,
      prev: "Previous",
      next: "Next",
    },
    summary: {
      totalSpending: "Total Spent",
      transactionsCount: "Transactions",
      transactionsUnit: "entries",
      averageExpense: "Average Expense",
    },
    toolbar: {
      sortDateDesc: "Newest date first",
      sortDateAsc: "Oldest date first",
      sortAmountDesc: "Highest amount first",
      sortAmountAsc: "Lowest amount first",
      allCategories: "All Categories",
      uncategorizedOption: "Uncategorized",
      resetFiltersTitle: "Reset filters",
      clearFilters: "Clear Filters",
      advancedFilters: "Advanced Filters",
      advancedFiltersTitle: "Advanced Filter Options",
      categoryLabel: "Category",
      fromDate: "From Date",
      toDate: "To Date",
      amountRange: "Amount Range",
      minPlaceholder: "Min",
      maxPlaceholder: "Max",
      appliedFilters: "Active filters:",
      selectedCategoryFallback: "Selected category",
      fromPrefix: "From:",
      toPrefix: "To:",
      amountPrefix: "Amount:",
    },
    card: {
      editAria: (cat) => `Edit ${cat} expense`,
      editTitle: "Edit expense",
      deleteAria: (cat) => `Delete ${cat} expense`,
      deleteTitle: "Delete expense",
    },
    formModal: {
      editTitle: "Edit Expense",
      createTitle: "Add New Expense",
      editDescription: "Update expense details and refresh your balance immediately",
      createDescription: "Log a new expense and link it to a category and budget",
      invalidAmount: "Please enter a valid amount greater than zero.",
      dateRequired: "Please select the expense date.",
      descTooLong: "Description cannot exceed 800 characters.",
      errorFallback: "An unexpected error occurred while saving the expense.",
      amountLabel: "Amount",
      categoryLabel: "Category",
      addCategoryLink: "Add new category",
      uncategorizedOption: "No category (Uncategorized)",
      limitPrefix: "Limit:",
      dateLabel: "Transaction Date",
      today: "Today",
      yesterday: "Yesterday",
      descriptionLabel: "Description & Notes",
      optionalTag: "(optional)",
      descriptionPlaceholder: "e.g. Electricity bill, groceries, lunch...",
      cancel: "Cancel",
      saving: "Saving...",
      saveChanges: "Save Changes",
      addExpense: "Add Expense",
    },
    deleteDialog: {
      title: "Delete Expense?",
      description: "Are you sure you want to delete this expense? This action cannot be undone.",
      errorFallback: "Failed to delete expense. Please try again later.",
      amountLabel: "Amount:",
      categoryLabel: "Category:",
      dateLabel: "Date:",
      descriptionLabel: "Description:",
      cancel: "Cancel",
      deleting: "Deleting...",
      confirmDelete: "Yes, Delete Expense",
    },
    emptyState: {
      filteredTitle: "No matching expenses found",
      filteredDesc: "No transactions matched your active filters (category, date range, or amount).",
      clearAllFilters: "Clear All Filters",
      emptyTitle: "Your expenses log is empty",
      emptyDesc:
        "No expenses have been recorded in your account yet. Start by adding your first daily expense to track spending accurately.",
      addFirstExpense: "Add First Expense",
    },
  },
  ar: {
    uncategorized: "غير مصنف",
    page: {
      title: "سجل المصروفات",
      totalCount: (count) => `${count} حركة مسجلة`,
      subtitle: "متابعة شاملة لجميع المصروفات اليومية مع خيارات التصفية والفرز والتقسيم",
      addNew: "إضافة مصروف جديد",
      errorTitle: "تعذر تحميل بيانات المصروفات",
      errorFallback: "حدث خطأ أثناء الاتصال بالخادم. يرجى التحقق من اتصالك والمحاولة مرة أخرى.",
      retry: "إعادة المحاولة",
      showingPage: (page, totalPages, total) =>
        `عرض الصفحة ${page} من إجمالي ${totalPages} صفحة (${total} حركة)`,
      prev: "السابق",
      next: "التالي",
    },
    summary: {
      totalSpending: "إجمالي الإنفاق",
      transactionsCount: "عدد العمليات",
      transactionsUnit: "حركة",
      averageExpense: "متوسط المصروف",
    },
    toolbar: {
      sortDateDesc: "الأحدث تاريخاً أولاً",
      sortDateAsc: "الأقدم تاريخاً أولاً",
      sortAmountDesc: "الأعلى مبلغاً أولاً",
      sortAmountAsc: "الأقل مبلغاً أولاً",
      allCategories: "جميع التصنيفات",
      uncategorizedOption: "بدون تصنيف (غير مصنف)",
      resetFiltersTitle: "إعادة ضبط الفلاتر",
      clearFilters: "مسح الفلاتر",
      advancedFilters: "تصفية متقدمة",
      advancedFiltersTitle: "خيارات التصفية المتقدمة",
      categoryLabel: "التصنيف",
      fromDate: "من تاريخ",
      toDate: "إلى تاريخ",
      amountRange: "نطاق المبلغ",
      minPlaceholder: "من",
      maxPlaceholder: "إلى",
      appliedFilters: "الفلاتر المطبقة:",
      selectedCategoryFallback: "تصنيف محدد",
      fromPrefix: "من:",
      toPrefix: "إلى:",
      amountPrefix: "المبلغ:",
    },
    card: {
      editAria: (cat) => `تعديل مصروف ${cat}`,
      editTitle: "تعديل المصروف",
      deleteAria: (cat) => `حذف مصروف ${cat}`,
      deleteTitle: "حذف المصروف",
    },
    formModal: {
      editTitle: "تعديل المصروف",
      createTitle: "إضافة مصروف جديد",
      editDescription: "تعديل تفاصيل المصروف وتحديث الرصيد الفوري",
      createDescription: "تسجيل حركة إنفاق جديدة وربطها بالتصنيف والميزانية",
      invalidAmount: "يرجى إدخال مبلغ صحيح أكبر من الصفر.",
      dateRequired: "يرجى تحديد تاريخ المصروف.",
      descTooLong: "لا يمكن أن يتجاوز الوصف 800 حرف.",
      errorFallback: "حدث خطأ غير متوقع أثناء حفظ المصروف.",
      amountLabel: "المبلغ",
      categoryLabel: "التصنيف",
      addCategoryLink: "إضافة تصنيف جديد",
      uncategorizedOption: "بدون تصنيف (غير مصنف)",
      limitPrefix: "سقف:",
      dateLabel: "تاريخ العملية",
      today: "اليوم",
      yesterday: "أمس",
      descriptionLabel: "الوصف والبيان",
      optionalTag: "(اختياري)",
      descriptionPlaceholder: "مثال: فاتورة الكهرباء، مشتريات سوبرماركت، وجبة غداء...",
      cancel: "إلغاء",
      saving: "جاري الحفظ...",
      saveChanges: "حفظ التعديلات",
      addExpense: "إضافة المصروف",
    },
    deleteDialog: {
      title: "تأكيد حذف المصروف",
      description: "هل أنت متأكد من رغبتك في حذف هذا المصروف؟ لا يمكن التراجع عن هذا الإجراء.",
      errorFallback: "فشل حذف المصروف، يرجى المحاولة لاحقاً.",
      amountLabel: "المبلغ:",
      categoryLabel: "التصنيف:",
      dateLabel: "التاريخ:",
      descriptionLabel: "الوصف:",
      cancel: "إلغاء",
      deleting: "جاري الحذف...",
      confirmDelete: "نعم، حذف المصروف",
    },
    emptyState: {
      filteredTitle: "لا توجد مصروفات مطابقة للبحث",
      filteredDesc: "لم نجد أي حركات مالية مطابقة للفلاتر المحددة (التصنيف، النطاق الزمني، أو المبلغ).",
      clearAllFilters: "مسح جميع الفلاتر",
      emptyTitle: "سجل المصروفات فارغ",
      emptyDesc:
        "لم تسجل أي مصروفات حتى الآن في حسابك. ابدأ بتسجيل أول حركة مصروف يومية لتتبع نفقاتك والتحكم بميزانيتك بدقة.",
      addFirstExpense: "إضافة أول مصروف الآن",
    },
  },
};
