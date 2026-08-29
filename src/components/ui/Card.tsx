import React from "react";
import { clsx } from "clsx";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className, glow = false }) => {
  return (
    <div
      className={clsx(
        "rounded-xl border border-slate-800 bg-slate-900/80 backdrop-blur-md p-5 text-slate-100 shadow-xl transition-all hover:border-slate-700",
        glow && "border-emerald-500/30 shadow-emerald-950/30 shadow-2xl",
        className
      )}
    >
      {children}
    </div>
  );
};
