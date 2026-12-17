import type { AppLocale } from "../types";

export interface CategoriesCopy {
  page: {
    toastUpdated: (name: string) => string;
    toastCreated: (name: string) => string;
    saveErrorFallback: string;
    limitUpdated: (name: string) => string;
    limitRemoved: (name: string) => string;
    limitErrorFallback: string;
    deleted: (name: string) => string;
    deleteErrorFallback: string;
    proactiveNotice: string;
    manageLabel: string;
  };
  header: {
    title: string;
    countLabel: (count: number) => string;
    subtitle: string;
    resetDemoTitle: string;
    resetDemoLabel: string;
    addCategory: string;
  };
  summary: {
    totalTitle: string;
    unit: string;
    allBadge: string;
    totalHint: string;
    withLimitTitle: string;
    withLimitBadge: string;
    withLimitHint: string;
    approachingTitle: string;
    exceededCount: (count: number) => string;
    highUsageBadge: string;
    safeBadge: string;
    approachingHint: string;
  };
  toolbar: {
    filters: {
      all: string;
      with_limit: string;
      without_limit: string;
      approaching_limit: string;
      exceeded_limit: string;
    };
    sorts: {
      name: string;
      highest_spent: string;
      closest_limit: string;
    };
    searchPlaceholder: string;
    searchAria: string;
    clearSearchAria: string;
    sortLabel: string;
    countOf: (filtered: number, total: number) => string;
    filterGroupAria: string;
    statusLabel: string;
    clearBtn: string;
  };
  card: {
    unavailable: string;
    noLimit: string;
    exceeded: (pct: string) => string;
    approaching: (pct: string) => string;
    normal: (pct: string) => string;
    transactionsCount: (count: number) => string;
    noTransactions: string;
    menuAria: (name: string) => string;
    editCategory: string;
    editLimit: string;
    deleteCategory: string;
    actualSpent: string;
    financialLimit: string;
    exceededBy: (amount: string) => string;
    remaining: (amount: string) => string;
    progressAria: (name: string) => string;
    budgetStatus: string;
  };
  formModal: {
    editTitle: string;
    createTitle: string;
    editDesc: string;
    createDesc: string;
    previewDefaultName: string;
    previewWithLimit: (amount: string) => string;
    previewNoLimit: string;
    previewBadge: string;
    duplicateError: string;
    nameLabel: string;
    namePlaceholder: string;
    colorLabel: string;
    colorGroupAria: string;
    iconLabel: string;
    iconGroupAria: string;
    limitLabel: string;
    limitHintRight: string;
    limitPlaceholder: string;
    limitNote: string;
    descriptionLabel: string;
    descriptionPlaceholder: string;
    cancel: string;
    saving: string;
    saveChanges: string;
    addCategory: string;
  };
  quickLimitModal: {
    title: string;
    description: (name: string) => string;
    invalidLimit: string;
    actualSpentPrefix: string;
    unavailable: string;
    newLimitLabel: string;
    currencyHint: string;
    placeholder: string;
    emptyNote: string;
    quickPresets: string;
    removeLimit: string;
    cancel: string;
    saving: string;
    saveLimit: string;
  };
  deleteDialog: {
    title: string;
    description: string;
    hasTransactions: (count: number) => string;
    noTransactions: string;
    warningTitle: string;
    warningDesc: string;
    integrityNote: string;
    cancel: string;
    deleting: string;
    confirmDelete: string;
  };
  emptyState: {
    errorTitle: string;
    errorFallback: string;
    retry: string;
    noSearchTitle: string;
    noSearchWithQuery: (query: string) => string;
    noSearchPlain: string;
    clearFiltersAndSearch: string;
    emptyTitle: string;
    emptyDesc: string;
    addFirstCategory: string;
  };
  validation: {
    nameRequired: string;
    nameMax: string;
    iconRequired: string;
    colorInvalid: string;
    descriptionMax: string;
    limitNumber: string;
    limitPositive: string;
  };
  iconLabels: Record<string, string>;
  colorLabels: Record<string, string>;
}

export const CATEGORIES_COPY: Record<AppLocale, CategoriesCopy> = {
  en: {
    page: {
      toastUpdated: (name) => `Category "${name}" updated successfully.`,
      toastCreated: (name) => `Category "${name}" added successfully.`,
      saveErrorFallback: "Could not save category details.",
      limitUpdated: (name) => `Spending limit for "${name}" updated successfully.`,
      limitRemoved: (name) => `Spending limit removed from "${name}".`,
      limitErrorFallback: "Could not update spending limit.",
      deleted: (name) => `Category "${name}" deleted.`,
      deleteErrorFallback: "Could not delete category.",
      proactiveNotice:
        "Spending limits enable proactive alerts when 85% or more of a category's monthly budget is used.",
      manageLabel: "Category Management",
    },
    header: {
      title: "Categories",
      countLabel: (count) => `${count} categories`,
      subtitle: "Organize expenses and monitor spending limits and budget caps per category",
      resetDemoTitle: "Restore default demo data",
      resetDemoLabel: "Reset Default",
      addCategory: "Add Category",
    },
    summary: {
      totalTitle: "Total Categories",
      unit: "total",
      allBadge: "Overview",
      totalHint: "All available categories",
      withLimitTitle: "With Spending Limit",
      withLimitBadge: "Capped",
      withLimitHint: "Tracked against a monthly budget limit",
      approachingTitle: "Near Spending Limit",
      exceededCount: (count) => `(${count} exceeded)`,
      highUsageBadge: "High Usage",
      safeBadge: "Healthy",
      approachingHint: "Used ≥85% of monthly limit",
    },
    toolbar: {
      filters: {
        all: "All",
        with_limit: "With Limit",
        without_limit: "No Limit",
        approaching_limit: "Near Limit",
        exceeded_limit: "Exceeded",
      },
      sorts: {
        name: "Name (A–Z)",
        highest_spent: "Highest Spent",
        closest_limit: "Closest to Limit",
      },
      searchPlaceholder: "Search categories...",
      searchAria: "Search categories by name or description",
      clearSearchAria: "Clear search text",
      sortLabel: "Sort:",
      countOf: (filtered, total) => `${filtered} of ${total}`,
      filterGroupAria: "Filter by limit status",
      statusLabel: "Status:",
      clearBtn: "Clear",
    },
    card: {
      unavailable: "Unavailable",
      noLimit: "No limit",
      exceeded: (pct) => `Exceeded (${pct}%)`,
      approaching: (pct) => `Near limit (${pct}%)`,
      normal: (pct) => `On track (${pct}%)`,
      transactionsCount: (count) => `${count} entries`,
      noTransactions: "No transactions",
      menuAria: (name) => `Options for category ${name}`,
      editCategory: "Edit Category",
      editLimit: "Edit Limit",
      deleteCategory: "Delete Category",
      actualSpent: "Actual Spent",
      financialLimit: "Monthly Limit",
      exceededBy: (amount) => `Over by ${amount}`,
      remaining: (amount) => `Remaining: ${amount}`,
      progressAria: (name) => `Budget usage for ${name}`,
      budgetStatus: "Budget Status:",
    },
    formModal: {
      editTitle: "Edit Category",
      createTitle: "Add New Category",
      editDesc: "Update category name, icon, color, and monthly spending limit.",
      createDesc: "Create a new category to organize expenses and track budget limits.",
      previewDefaultName: "New Category Name",
      previewWithLimit: (amount) => `Suggested limit: ${amount}`,
      previewNoLimit: "No spending limit set",
      previewBadge: "Preview",
      duplicateError: "Another category with this name already exists. Please choose a unique name.",
      nameLabel: "Category Name",
      namePlaceholder: "e.g. Groceries, Utilities, Home Maintenance...",
      colorLabel: "Accent Color",
      colorGroupAria: "Category colors",
      iconLabel: "Icon",
      iconGroupAria: "Category icons",
      limitLabel: "Monthly Spending Limit (Optional)",
      limitHintRight: "Amount in account currency",
      limitPlaceholder: "Leave empty for unlimited category",
      limitNote: 'If left empty, this category will be marked "No limit" with no limit alerts.',
      descriptionLabel: "Description (Optional)",
      descriptionPlaceholder: "Notes explaining what this category covers...",
      cancel: "Cancel",
      saving: "Saving...",
      saveChanges: "Save Changes",
      addCategory: "Add Category",
    },
    quickLimitModal: {
      title: "Edit Spending Limit",
      description: (name) => `Adjust or remove the monthly limit for "${name}".`,
      invalidLimit: "Limit must be a positive number greater than zero (or leave blank to remove).",
      actualSpentPrefix: "Actual spent recorded: ",
      unavailable: "Unavailable",
      newLimitLabel: "New Monthly Limit",
      currencyHint: "In account currency",
      placeholder: "Leave blank to remove limit",
      emptyNote: 'Leaving this blank sets the category to "No limit".',
      quickPresets: "One-tap presets:",
      removeLimit: "Remove Limit",
      cancel: "Cancel",
      saving: "Saving...",
      saveLimit: "Save Limit",
    },
    deleteDialog: {
      title: "Delete Category?",
      description: "Please review the details and impact of deleting this category.",
      hasTransactions: (count) => `Linked to ${count} recorded transactions`,
      noTransactions: "No transactions linked to this category",
      warningTitle: "Important notice about past expenses:",
      warningDesc:
        "This category will no longer appear when adding new expenses. Existing expenses stay preserved with their recorded category name.",
      integrityNote:
        "Data integrity: No past amounts or receipts will be deleted so your reports and totals remain accurate.",
      cancel: "Cancel",
      deleting: "Deleting...",
      confirmDelete: "Confirm Delete",
    },
    emptyState: {
      errorTitle: "Could not load categories",
      errorFallback: "An error occurred while fetching categories. Please check your connection and try again.",
      retry: "Retry",
      noSearchTitle: "No matching categories found",
      noSearchWithQuery: (query) =>
        `No categories match "${query}" or your currently selected filters.`,
      noSearchPlain: "No categories match the selected filter criteria.",
      clearFiltersAndSearch: "Clear Filters & Search",
      emptyTitle: "No categories added yet",
      emptyDesc: "Start by adding categories to organize your expenses and monitor spending limits.",
      addFirstCategory: "Add First Category",
    },
    validation: {
      nameRequired: "Category name is required",
      nameMax: "Category name must not exceed 50 characters",
      iconRequired: "Please select an icon for the category",
      colorInvalid: "Please select a valid hex color",
      descriptionMax: "Description must not exceed 200 characters",
      limitNumber: "Please enter a valid number",
      limitPositive: "Limit must be greater than zero (or leave blank for no limit)",
    },
    iconLabels: {
      ShoppingCart: "Groceries & Supplies",
      Home: "Housing & Utilities",
      Car: "Transport & Car",
      Fuel: "Fuel & Gas",
      Utensils: "Dining & Food",
      Coffee: "Cafes & Drinks",
      HeartPulse: "Health & Medical",
      GraduationCap: "Education & Tuition",
      BookOpen: "Books & Culture",
      ShoppingBag: "Shopping & Apparel",
      Phone: "Telecom & Internet",
      Zap: "Electricity & Energy",
      Wrench: "Repairs & Tools",
      Baby: "Kids & Baby",
      Gift: "Gifts & Occasions",
      Plane: "Travel & Tourism",
      Film: "Cinema & Leisure",
      Dumbbell: "Sports & Fitness",
      Briefcase: "Work & Business",
      Wallet: "Wallet & Cash",
      Coins: "Savings & Change",
      Receipt: "Bills & Receipts",
      Shield: "Insurance & Protection",
      Layers: "Miscellaneous",
    },
    colorLabels: {
      "#16856B": "Finance Teal",
      "#D5A64A": "Muted Gold",
      "#14263D": "Deep Navy",
      "#3B82F6": "Sky Blue",
      "#EC4899": "Vibrant Pink",
      "#10B981": "Emerald Green",
      "#8B5CF6": "Royal Purple",
      "#F59E0B": "Warm Amber",
      "#06B6D4": "Bright Cyan",
      "#64748B": "Slate Gray",
    },
  },
  ar: {
    page: {
      toastUpdated: (name) => `تم تحديث بيانات تصنيف "${name}" بنجاح.`,
      toastCreated: (name) => `تمت إضافة تصنيف "${name}" بنجاح.`,
      saveErrorFallback: "تعذر حفظ بيانات التصنيف",
      limitUpdated: (name) => `تم تحديث سقف ميزانية "${name}" بنجاح.`,
      limitRemoved: (name) => `تم إلغاء سقف ميزانية "${name}".`,
      limitErrorFallback: "تعذر تحديث سقف الميزانية",
      deleted: (name) => `تم حذف تصنيف "${name}".`,
      deleteErrorFallback: "تعذر حذف التصنيف",
      proactiveNotice:
        "حدود الإنفاق تتيح لك التنبيه الاستباقي عند استهلاك 85% أو أكثر من الميزانية الشهرية المحددة للتصنيف.",
      manageLabel: "إدارة التصنيفات",
    },
    header: {
      title: "التصنيفات",
      countLabel: (count) => `${count} تصنيف`,
      subtitle: "تنظيم المصروفات ومراقبة حدود الإنفاق وسقوف الميزانية لكل تصنيف",
      resetDemoTitle: "استعادة البيانات التجريبية الافتراضية",
      resetDemoLabel: "استعادة الافتراضي",
      addCategory: "إضافة تصنيف",
    },
    summary: {
      totalTitle: "إجمالي التصنيفات",
      unit: "تصنيف",
      allBadge: "شاملة",
      totalHint: "كافة التصنيفات المتاحة",
      withLimitTitle: "ذات حدود إنفاق",
      withLimitBadge: "مقيدة بسقف",
      withLimitHint: "تخضع لرقابة ميزانية شهرية",
      approachingTitle: "اقتربت من حد الإنفاق",
      exceededCount: (count) => `(${count} تجاوزت)`,
      highUsageBadge: "استهلاك مرتفع",
      safeBadge: "آمنة",
      approachingHint: "استهلكت ≥85% من سقف الميزانية",
    },
    toolbar: {
      filters: {
        all: "الكل",
        with_limit: "بحد إنفاق",
        without_limit: "بدون حد إنفاق",
        approaching_limit: "اقترب من الحد",
        exceeded_limit: "تجاوز الحد",
      },
      sorts: {
        name: "الاسم (أبجديًا)",
        highest_spent: "أعلى إنفاق",
        closest_limit: "الأقرب للحد",
      },
      searchPlaceholder: "ابحث عن تصنيف...",
      searchAria: "ابحث عن تصنيف بالاسم أو الوصف",
      clearSearchAria: "مسح نص البحث",
      sortLabel: "الترتيب:",
      countOf: (filtered, total) => `${filtered} من ${total}`,
      filterGroupAria: "تصفية حسب حالة حد الإنفاق",
      statusLabel: "الحالة:",
      clearBtn: "مسح",
    },
    card: {
      unavailable: "غير متوفر",
      noLimit: "بدون حد إنفاق",
      exceeded: (pct) => `تجاوز الحد (${pct}%)`,
      approaching: (pct) => `اقترب من الحد (${pct}%)`,
      normal: (pct) => `ضمن الحد (${pct}%)`,
      transactionsCount: (count) => `${count} حركة`,
      noTransactions: "لا توجد عمليات",
      menuAria: (name) => `خيارات تصنيف ${name}`,
      editCategory: "تعديل التصنيف",
      editLimit: "تعديل حد الإنفاق",
      deleteCategory: "حذف التصنيف",
      actualSpent: "الإنفاق الفعلي",
      financialLimit: "الحد المالي",
      exceededBy: (amount) => `تجاوز بمقدار ${amount}`,
      remaining: (amount) => `المتبقي: ${amount}`,
      progressAria: (name) => `نسبة استهلاك ميزانية تصنيف ${name}`,
      budgetStatus: "حالة الميزانية:",
    },
    formModal: {
      editTitle: "تعديل بيانات التصنيف",
      createTitle: "إضافة تصنيف جديد",
      editDesc: "تحديث اسم التصنيف، أيقونته، لونه، وسقف الإنفاق المالي المخصص له.",
      createDesc: "أضف تصنيفًا جديدًا لتوزيع مصروفاتك ومراقبة ميزانيتك بفعالية.",
      previewDefaultName: "اسم التصنيف الجديد",
      previewWithLimit: (amount) => `الحد المالي المقترح: ${amount}`,
      previewNoLimit: "بدون حد إنفاق محدد",
      previewBadge: "معاينة",
      duplicateError: "يوجد تصنيف آخر بهذا الاسم بالفعل. يرجى اختيار اسم فريد.",
      nameLabel: "اسم التصنيف",
      namePlaceholder: "مثال: البقالة والتموين، الصيانة المنزلية...",
      colorLabel: "لون التصنيف المميز",
      colorGroupAria: "ألوان التصنيف",
      iconLabel: "الأيقونة المعبرة",
      iconGroupAria: "أيقونات التصنيف",
      limitLabel: "حد الإنفاق الشهري (اختياري)",
      limitHintRight: "المبلغ بالعملة المعتمدة",
      limitPlaceholder: "اتركه فارغًا إذا كان التصنيف بدون سقف محدد",
      limitNote: "إذا لم تحدد حدًا ماليًا، سيتم تصنيف القسم بأنه \"بدون حد إنفاق\" ولن تظهر له تنبيهات تجاوز.",
      descriptionLabel: "الوصف (اختياري)",
      descriptionPlaceholder: "ملاحظات توضيحية حول نفقات هذا التصنيف...",
      cancel: "إلغاء",
      saving: "جاري الحفظ...",
      saveChanges: "حفظ التعديلات",
      addCategory: "إضافة التصنيف",
    },
    quickLimitModal: {
      title: "تعديل حد الإنفاق",
      description: (name) => `تعديل أو إلغاء السقف المالي المخصص لتصنيف "${name}".`,
      invalidLimit: "يجب أن يكون حد الإنفاق رقمًا موجبًا أكبر من صفر (أو اتركه فارغًا لإلغاء الحد).",
      actualSpentPrefix: "الإنفاق الفعلي المسجل: ",
      unavailable: "غير متوفر",
      newLimitLabel: "الحد المالي الجديد",
      currencyHint: "المبلغ بالعملة المعتمدة",
      placeholder: "اتركه فارغًا لإلغاء الحد المالي",
      emptyNote: "إذا تركت الحقل فارغًا، سيصبح التصنيف \"بدون حد إنفاق\".",
      quickPresets: "اقتراحات سريعة بلمسة واحدة:",
      removeLimit: "إلغاء الحد",
      cancel: "إلغاء",
      saving: "جاري الحفظ...",
      saveLimit: "حفظ الحد المالي",
    },
    deleteDialog: {
      title: "حذف التصنيف؟",
      description: "يرجى مراجعة تفاصيل ونتائج إجراء حذف هذا التصنيف بعناية.",
      hasTransactions: (count) => `مرتبط بـ ${count} عملية مالية مسجلة`,
      noTransactions: "لا توجد عمليات مرتبطة بهذا التصنيف",
      warningTitle: "تنبيه هام حول العمليات السابقة:",
      warningDesc:
        "لن يعود هذا التصنيف متاحًا للاختيار عند تسجيل مصروف جديد. ستبقى المصروفات السابقة محفوظة بالكامل مع الاحتفاظ باسم التصنيف المسجل معها.",
      integrityNote:
        "سلامة البيانات: لن يتم حذف أي مبالغ أو فواتير سابقة لحماية دقة التقارير وحسابات الميزانية الإجمالية.",
      cancel: "إلغاء",
      deleting: "جاري الحذف...",
      confirmDelete: "تأكيد الحذف",
    },
    emptyState: {
      errorTitle: "تعذر تحميل التصنيفات",
      errorFallback: "حدث خطأ أثناء جلب التصنيفات من الخادم. يرجى التحقق من الاتصال والمحاولة مجددًا.",
      retry: "إعادة المحاولة",
      noSearchTitle: "ما لقينا تصنيفات مطابقة",
      noSearchWithQuery: (query) =>
        `لا توجد تصنيفات تطابق البحث عن "${query}" أو الفلاتر المحددة حاليًا.`,
      noSearchPlain: "لا توجد تصنيفات تنطبق عليها شروط التصفية المحددة.",
      clearFiltersAndSearch: "مسح الفلاتر والبحث",
      emptyTitle: "لم يتم إضافة أي تصنيفات بعد",
      emptyDesc: "ابدأ بإضافة تصنيفات لتنظيم مصروفاتك ومتابعة حدود الإنفاق.",
      addFirstCategory: "إضافة أول تصنيف",
    },
    validation: {
      nameRequired: "اسم التصنيف مطلوب ولا يمكن تركه فارغًا",
      nameMax: "اسم التصنيف يجب ألا يتجاوز 50 حرفًا",
      iconRequired: "يرجى اختيار أيقونة للتصنيف",
      colorInvalid: "يرجى اختيار لون صالح بصيغة الست عشري",
      descriptionMax: "الوصف يجب ألا يتجاوز 200 حرف",
      limitNumber: "يجب إدخال رقم صحيح أو عشري",
      limitPositive: "يجب أن يكون حد الإنفاق أكبر من صفر (أو اتركه فارغًا بدون حد)",
    },
    iconLabels: {
      ShoppingCart: "بقالة وتموين",
      Home: "سكن وفواتير",
      Car: "مواصلات وسيارة",
      Fuel: "وقود ومحروقات",
      Utensils: "مطاعم وأغذية",
      Coffee: "كافيهات ومشروبات",
      HeartPulse: "صحة وطب",
      GraduationCap: "تعليم وجامعة",
      BookOpen: "كتب وثقافة",
      ShoppingBag: "تسوق وملابس",
      Phone: "اتصالات وإنترنت",
      Zap: "كهرباء وطاقة",
      Wrench: "صيانة وأدوات",
      Baby: "أطفال ومستلزمات",
      Gift: "هدايا ومناسبات",
      Plane: "سفر وسياحة",
      Film: "سينما وترفيه",
      Dumbbell: "رياضة ولياقة",
      Briefcase: "عمل واستثمار",
      Wallet: "محفظة ونقد",
      Coins: "ادخار وفراطة",
      Receipt: "فواتير ومستندات",
      Shield: "تأمين وحماية",
      Layers: "متفرقات أخرى",
    },
    colorLabels: {
      "#16856B": "تركواز مالي",
      "#D5A64A": "ذهبي هادئ",
      "#14263D": "كحلي رصين",
      "#3B82F6": "أزرق سماوي",
      "#EC4899": "وردي حيوي",
      "#10B981": "زمردي طبيعي",
      "#8B5CF6": "بنفسجي ملكي",
      "#F59E0B": "عنبري دافئ",
      "#06B6D4": "سماوي ساطع",
      "#64748B": "رمادي أردوازي",
    },
  },
};
