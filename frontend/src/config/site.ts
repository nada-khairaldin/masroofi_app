import { defaultCurrency } from "./currency";

export interface NavItem {
  title: string;
  href: string;
  iconName: string;
  description?: string;
}

export const siteConfig = {
  name: "مصروفي",
  nameEn: "Masrofi",
  description: "Smart personal and family expense and monthly budget manager built for clarity and trust",
  url: "https://masroofi.app",
  direction: "ltr" as const,
  language: "en" as const,
  currency: defaultCurrency,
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
  ] satisfies NavItem[],
  version: "0.1.0",
} as const;

export type SiteConfig = typeof siteConfig;
