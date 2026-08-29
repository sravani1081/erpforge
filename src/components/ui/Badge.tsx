import React from "react";
import { clsx } from "clsx";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "success" | "warning" | "danger" | "info" | "neutral" | "purple" | "rose" | "teal";
  size?: "sm" | "md";
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "info",
  size = "md",
  className,
}) => {
  const baseStyles = "inline-flex items-center font-medium rounded-full border";

  const variants = {
    success: "bg-emerald-950/60 border-emerald-500/40 text-emerald-300",
    warning: "bg-amber-950/60 border-amber-500/40 text-amber-300",
    danger: "bg-rose-950/60 border-rose-500/40 text-rose-300",
    info: "bg-cyan-950/60 border-cyan-500/40 text-cyan-300",
    neutral: "bg-slate-800 border-slate-700 text-slate-300",
    purple: "bg-purple-950/60 border-purple-500/40 text-purple-300",
    rose: "bg-rose-950/60 border-rose-500/40 text-rose-300",
    teal: "bg-teal-950/60 border-teal-500/40 text-teal-300",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-xs gap-1",
    md: "px-2.5 py-1 text-xs gap-1.5",
  };

  return (
    <span className={clsx(baseStyles, variants[variant], sizes[size], className)}>
      {children}
    </span>
  );
};
