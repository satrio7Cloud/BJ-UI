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
      bg: "bg-[#FFF3C4]",
      text: "text-[#A87500]",
      badgeBg: "bg-[#FFF3C4]",
      badgeText: "text-[#A87500]",
      icon: CreditCard,
    };
  }
  if (cat.includes("mutasi")) {
    return {
      bg: "bg-[#FFF3C4]",
      text: "text-[#A87500]",
      badgeBg: "bg-[#FFF3C4]",
      badgeText: "text-[#A87500]",
      icon: Car,
    };
  }
  if (cat.includes("balik")) {
    return {
      bg: "bg-[#FFF3C4]",
      text: "text-[#A87500]",
      badgeBg: "bg-[#FFF3C4]",
      badgeText: "text-[#A87500]",
      icon: User,
    };
  }
  return {
    bg: "bg-[#FFF3C4]",
    text: "text-[#A87500]",
    badgeBg: "bg-[#FFF3C4]",
    badgeText: "text-[#A87500]",
    icon: FileText,
  };
};
