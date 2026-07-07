"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  gradient?: boolean;
  padding?: "sm" | "md" | "lg" | "none";
  as?: "div" | "section" | "article";
}

const paddings = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export function GlassCard({
  children,
  className,
  hover = false,
  glow = false,
  gradient = false,
  padding = "md",
  as: Component = "div",
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative"
    >
      {gradient && (
        <div className="absolute -inset-[1px] bg-gradient-to-r from-blue-500/20 via-indigo-500/20 to-purple-500/20 rounded-2xl blur-sm" />
      )}
      <Component
        className={cn(
          "relative glass-card",
          paddings[padding],
          hover && "glass-card-hover",
          glow && "shadow-lg shadow-primary/5",
          className
        )}
      >
        {children}
      </Component>
    </motion.div>
  );
}
