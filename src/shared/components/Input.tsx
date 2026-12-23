import { forwardRef, type InputHTMLAttributes } from "react";

export type InputTone = "blue" | "emerald" | "purple" | "none";
export type InputSize = "sm" | "md";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Warna ring/border saat fokus. Default: blue. */
  tone?: InputTone;
  /** Ukuran padding & teks. Default: md. */
  inputSize?: InputSize;
  /** Default true. Set false jika lebar input diatur sendiri via className. */
  fullWidth?: boolean;
}

const BASE_CLASS =
  "border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 outline-none transition-colors disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400 dark:border-slate-700 dark:bg-slate-800/80 dark:text-white";

const SIZE_CLASS: Record<InputSize, string> = {
  md: "rounded-xl px-3.5 py-2.5 text-xs sm:text-sm",
  sm: "rounded-lg px-2.5 py-1 text-xs",
};

const TONE_CLASS: Record<InputTone, string> = {
  blue: "focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20",
  emerald: "focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20",
  purple: "focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20",
  none: "",
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className = "",
      type = "text",
      tone = "blue",
      inputSize = "md",
      fullWidth = true,
      ...props
    },
    ref,
  ) => {
    const classes = [
      fullWidth ? "w-full" : "",
      BASE_CLASS,
      SIZE_CLASS[inputSize],
      TONE_CLASS[tone],
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return <input ref={ref} type={type} className={classes} {...props} />;
  },
);

Input.displayName = "Input";

export default Input;
