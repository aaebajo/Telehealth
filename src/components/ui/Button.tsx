import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "cta";
export type ButtonSize = "sm" | "md" | "lg" | "xl";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  fullWidth?: boolean;
  loading?: boolean;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:   "bg-sage-700 hover:bg-sage-600 text-white font-semibold shadow-md hover:shadow-lg transition-all",
  secondary: "bg-sage-100 hover:bg-sage-200 text-sage-900 font-semibold transition-all",
  outline:   "border-2 border-sage-600 text-sage-700 hover:bg-sage-50 font-semibold transition-all",
  ghost:     "text-sage-700 hover:bg-sage-50 font-medium transition-all",
  cta:       "btn-cta-glow font-bold animate-glow-pulse",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm rounded-lg",
  md: "px-5 py-2.5 text-sm rounded-xl",
  lg: "px-7 py-3.5 text-base rounded-2xl",
  xl: "px-8 py-4 text-lg rounded-full",
};

export default function Button({
  variant = "primary",
  size = "md",
  href,
  fullWidth = false,
  loading = false,
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 select-none",
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && "w-full",
    (disabled || loading) && "opacity-60 cursor-not-allowed pointer-events-none",
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {loading ? <Spinner /> : children}
      </Link>
    );
  }

  return (
    <button className={classes} disabled={disabled || loading} {...props}>
      {loading ? <Spinner /> : children}
    </button>
  );
}

function Spinner() {
  return (
    <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
  );
}
