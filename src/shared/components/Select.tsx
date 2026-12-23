import { forwardRef, type SelectHTMLAttributes } from "react";

export type SelectTone = "blue" | "emerald" | "purple" | "none";
export type SelectSize = "sm" | "md";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  /** Warna ring/border saat fokus. Default: blue. */
  tone?: SelectTone;
  /** Ukuran padding & teks. Default: md. */
  selectSize?: SelectSize;
  /** Default true. Set false jika lebar select diatur sendiri via className. */
  fullWidth?: boolean;
}

const BASE_CLASS =
  "border border-slate-200 bg-slate-50 text-slate-900 outline-none transition-colors disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400 dark:border-slate-700 dark:bg-slate-800/80 dark:text-white";

const SIZE_CLASS: Record<SelectSize, string> = {
  md: "rounded-xl px-3.5 py-2.5 text-xs sm:text-sm",
  sm: "rounded-lg px-2.5 py-1 text-xs",
};

const TONE_CLASS: Record<SelectTone, string> = {
  blue: "focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20",
  emerald: "focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20",
  purple: "focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20",
  none: "",
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      className = "",
      tone = "blue",
      selectSize = "md",
      fullWidth = true,
      children,
      ...props
    },
    ref,
  ) => {
    const classes = [
      fullWidth ? "w-full" : "",
      BASE_CLASS,
      SIZE_CLASS[selectSize],
      TONE_CLASS[tone],
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <select ref={ref} className={classes} {...props}>
        {children}
      </select>
    );
  },
);

Select.displayName = "Select";

export default Select;
