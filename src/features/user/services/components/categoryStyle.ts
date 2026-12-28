import { Car, CreditCard, FileText, User } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface CategoryStyle {
  bg: string;
  text: string;
  badgeBg: string;
  badgeText: string;
  icon: LucideIcon;
}

export const getCategoryStyle = (category: string): CategoryStyle => {
  const cat = category.toLowerCase();
  if (cat.includes("payment")) {
    return {
      bg: "bg-emerald-50",
      text: "text-emerald-600",
      badgeBg: "bg-emerald-50",
      badgeText: "text-emerald-700",
      icon: CreditCard,
    };
  }
  if (cat.includes("mutasi")) {
    return {
      bg: "bg-blue-50",
      text: "text-blue-600",
      badgeBg: "bg-blue-50",
      badgeText: "text-blue-700",
      icon: Car,
    };
  }
  if (cat.includes("balik")) {
    return {
      bg: "bg-purple-50",
      text: "text-purple-600",
      badgeBg: "bg-purple-50",
      badgeText: "text-purple-700",
      icon: User,
    };
  }
  return {
    bg: "bg-amber-50",
    text: "text-amber-600",
    badgeBg: "bg-amber-50",
    badgeText: "text-amber-700",
    icon: FileText,
  };
};
