import { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

interface SectionProps {
  children: ReactNode;
  className?: string;
  theme?: "light" | "cream" | "dark";
  padded?: boolean;
  id?: string;
}

export function Section({
  children,
  className,
  theme = "light",
  padded = true,
  id,
}: SectionProps) {
  const themes = {
    light: "bg-botanical-bg text-botanical-text",
    cream: "bg-botanical-cream text-botanical-text",
    dark: "bg-botanical-text text-botanical-bg selection:bg-botanical-accent/40 selection:text-white",
  };

  return (
    <section
      id={id}
      className={twMerge(
        "relative w-full",
        themes[theme],
        padded && "py-24 md:py-32 lg:py-40",
        className
      )}
    >
      {children}
    </section>
  );
}

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={twMerge(
        "max-w-7xl mx-auto px-6 md:px-12 lg:px-24",
        className
      )}
    >
      {children}
    </div>
  );
}
