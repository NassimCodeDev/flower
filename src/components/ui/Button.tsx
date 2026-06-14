"use client";

import { HTMLMotionProps, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { forwardRef, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  withArrow?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      withArrow = false,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "group relative inline-flex items-center justify-center font-sans tracking-[0.15em] text-[0.75rem] uppercase overflow-hidden transition-all duration-700 ease-[0.16,1,0.3,1] focus:outline-none disabled:opacity-50 disabled:pointer-events-none rounded-none";

    const variants = {
      primary:
        "bg-botanical-accent text-white hover:bg-botanical-text",
      secondary:
        "bg-botanical-surface-dark text-white hover:bg-botanical-accent",
      outline:
        "border border-botanical-text/30 text-botanical-text bg-transparent hover:border-botanical-text hover:bg-botanical-text hover:text-white",
      ghost: "text-botanical-text bg-transparent hover:bg-botanical-text/5",
    };

    const sizes = {
      sm: "h-12 px-6",
      md: "h-14 px-8",
      lg: "h-16 px-10",
    };

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.98 }}
        className={twMerge(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        <span className="relative z-10 flex items-center gap-3">
          <span className="translate-y-[1px] font-semibold">{children as ReactNode}</span>
          {withArrow && (
            <ArrowRight className="w-4 h-4 transition-transform duration-500 ease-[0.16,1,0.3,1] group-hover:translate-x-1.5" strokeWidth={1.5} />
          )}
        </span>
        {variant !== "ghost" && (
           <div className="absolute inset-0 bg-black/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1] z-0" />
        )}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
