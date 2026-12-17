import type { AppLocale } from "../types";

export interface NavItemCopy {
  title: string;
  href: "/dashboard" | "/expenses" | "/categories" | "/reports" | "/settings";
  iconName: "LayoutDashboard" | "Receipt" | "FolderTree" | "BarChart3" | "Settings";
  description: string;
}

export interface CommonCopy {
  brandName: string;
  brandNameAlt: string;
  tagline: string;
  copyright: string;
  navItems: NavItemCopy[];
  sidebar: {
    ariaLabel: string;
    quickNav: string;
    logout: string;
  };
  header: {
    addExpenseDesktop: string;
    addExpenseMobile: string;
    logout: string;
  };
  mobileNav: {
    ariaLabel: string;
  };
  authGuard: {
    verifyingSession: string;
  };
  offline: {
    message: string;
    badge: string;
  };
  modal: {
    close: string;
  };
  theme: {
    toLight: string;
    toDark: string;
  };
  actions: {
    save: string;
    saving: string;
    cancel: string;
    delete: string;
    deleting: string;
    edit: string;
    retry: string;
    close: string;
    confirm: string;
    loading: string;
    invalidDate: string;
  };
  currencies: Record<
    "ILS" | "USD" | "JOD" | "EUR",
    { name: string; description: string }
  >;
  apiErrors: {
    networkError: string;
    genericError: string;
    unauthorized: string;
    forbidden: string;
    notFound: string;
    conflict: string;
    serverError: string;
    invalidCredentials: string;
    emailRegistered: string;
    sessionExpired: string;
    validationFailed: string;
  };
}

export const COMMON_COPY: Record<AppLocale, CommonCopy> = {
  en: {
    brandName: "Masrofi",
    brandNameAlt: "مصروفي",
    tagline: "Smart personal & family expense and monthly budget manager built for clarity and trust.",
    copyright: "All rights reserved © 2026 — Masrofi (مصروفي)",
    navItems: [
      {
        title: "Dashboard",
        href: "/dashboard",
        iconName: "LayoutDashboard",
        description: "Overview of your budget, expenses, and spending pace",
      },
      {
        title: "Expenses",
        href: "/expenses",
        iconName: "Receipt",
        description: "Daily transactions and expense log",
      },
      {
        title: "Categories",
        href: "/categories",
        iconName: "FolderTree",
        description: "Manage spending categories and limits",
      },
      {
        title: "Reports",
        href: "/reports",
        iconName: "BarChart3",
        description: "Budget cycle analytics and breakdowns",
      },
      {
        title: "Settings",
        href: "/settings",
        iconName: "Settings",
        description: "Account, language, currency, and theme preferences",
      },
    ],
    sidebar: {
      ariaLabel: "Primary Sidebar Navigation",
      quickNav: "QUICK NAVIGATION",
      logout: "Log out",
    },
    header: {
      addExpenseDesktop: "Add Expense",
      addExpenseMobile: "Expense",
      logout: "Log out",
    },
    mobileNav: {
      ariaLabel: "Mobile Bottom Navigation",
    },
    authGuard: {
      verifyingSession: "Verifying your session...",
    },
    offline: {
      message: "You are currently working offline.",
      badge: "Offline",
    },
    modal: {
      close: "Close dialog",
    },
    theme: {
      toLight: "Switch to light mode",
      toDark: "Switch to dark mode",
    },
    actions: {
      save: "Save",
      saving: "Saving...",
      cancel: "Cancel",
      delete: "Delete",
      deleting: "Deleting...",
      edit: "Edit",
      retry: "Retry",
      close: "Close",
      confirm: "Confirm",
      loading: "Loading...",
      invalidDate: "Invalid date",
    },
    currencies: {
      ILS: { name: "Israeli New Shekel", description: "Local circulating currency" },
      USD: { name: "US Dollar", description: "Standard US Dollar" },
      JOD: { name: "Jordanian Dinar", description: "Jordanian Dinar" },
      EUR: { name: "Euro", description: "Unified European Euro" },
    },
    apiErrors: {
      networkError: "Could not reach Masroofi server. Check your internet connection and try again.",
      genericError: "An error occurred while processing your request.",
      unauthorized: "Invalid credentials or expired session.",
      forbidden: "You do not have permission to access this resource.",
      notFound: "The requested resource was not found.",
      conflict: "This record already exists.",
      serverError: "Unexpected server error. Please try again later.",
      invalidCredentials: "Invalid email or password.",
      emailRegistered: "This email is already registered. Please log in or use another email.",
      sessionExpired: "Your session is invalid or has expired. Please log in again.",
      validationFailed: "Invalid input data. Please check the highlighted fields.",
    },
  },
  ar: {
    brandName: "مصروفي",
    brandNameAlt: "Masrofi",
    tagline: "نظام ذكي وشامل لإدارة المصروفات والميزانية الشخصية والعائلية بأسلوب احترافي وموثوق",
    copyright: "جميع الحقوق محفوظة © 2026 — مصروفي (Masrofi)",
    navItems: [
      {
        title: "لوحة التحكم",
        href: "/dashboard",
        iconName: "LayoutDashboard",
        description: "نظرة عامة على الميزانية، المصروفات، وحالة الإنفاق",
      },
      {
        title: "المصروفات",
        href: "/expenses",
        iconName: "Receipt",
        description: "سجل العمليات والمصروفات اليومية",
      },
      {
        title: "التصنيفات",
        href: "/categories",
        iconName: "FolderTree",
        description: "إدارة وتوزيع تصنيفات الإنفاق",
      },
      {
        title: "التقارير المالية",
        href: "/reports",
        iconName: "BarChart3",
        description: "تحليلات وإحصائيات دورات الميزانية",
      },
      {
        title: "الإعدادات",
        href: "/settings",
        iconName: "Settings",
        description: "تفضيلات الحساب، اللغة، العملة، والوضع الليلي",
      },
    ],
    sidebar: {
      ariaLabel: "القائمة الجانبية الرئيسية",
      quickNav: "التنقل السريع",
      logout: "تسجيل الخروج",
    },
    header: {
      addExpenseDesktop: "إضافة مصروف",
      addExpenseMobile: "مصروف",
      logout: "تسجيل الخروج",
    },
    mobileNav: {
      ariaLabel: "شريط التنقل السفلي للهواتف",
    },
    authGuard: {
      verifyingSession: "جاري التحقق من بيانات الجلسة...",
    },
    offline: {
      message: "أنت تعمل في وضع عدم الاتصال حالياً.",
      badge: "غير متصل",
    },
    modal: {
      close: "إغلاق النافذة",
    },
    theme: {
      toLight: "التحويل للوضع الفاتح",
      toDark: "التحويل للوضع الداكن",
    },
    actions: {
      save: "حفظ",
      saving: "جاري الحفظ...",
      cancel: "إلغاء",
      delete: "حذف",
      deleting: "جاري الحذف...",
      edit: "تعديل",
      retry: "إعادة المحاولة",
      close: "إغلاق",
      confirm: "تأكيد",
      loading: "جاري التحميل...",
      invalidDate: "تاريخ غير صالح",
    },
    currencies: {
      ILS: { name: "شيكل إسرائيلي جديد", description: "العملة المتداولة محلياً" },
      USD: { name: "دولار أمريكي", description: "الدولار الأمريكي القياسي" },
      JOD: { name: "دينار أردني", description: "الدينار الأردني" },
      EUR: { name: "يورو أوروبي", description: "اليورو الأوروبي الموحد" },
    },
    apiErrors: {
      networkError: "تعذر الاتصال بخادم مصروفي. يرجى التحقق من اتصالك بالإنترنت وتشغيل الخادم.",
      genericError: "حدث خطأ أثناء معالجة الطلب",
      unauthorized: "بيانات الاعتماد غير صالحة أو انتهت الجلسة",
      forbidden: "ليس لديك الصلاحية للوصول إلى هذا المورد",
      notFound: "العنصر المطلوب غير موجود",
      conflict: "هذا السجل موجود بالفعل ومسجل مسبقاً",
      serverError: "حدث خطأ غير متوقع في الخادم، يرجى المحاولة لاحقاً",
      invalidCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة",
      emailRegistered: "هذا البريد الإلكتروني مسجل مسبقاً، يرجى تسجيل الدخول أو استخدام بريد آخر",
      sessionExpired: "جلسة العمل غير صالحة أو منتهية، يرجى تسجيل الدخول مجدداً",
      validationFailed: "البيانات المدخلة غير صالحة، يرجى التحقق من الحقول",
    },
  },
};
