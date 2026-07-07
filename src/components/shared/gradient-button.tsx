"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ReactNode } from "react";

interface GradientButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  size?: "sm" | "default" | "lg" | "xl";
  disabled?: boolean;
  type?: "button" | "submit";
  glow?: boolean;
  icon?: ReactNode;
}

export function GradientButton({
  children,
  onClick,
  className,
  size = "default",
  disabled = false,
  type = "button",
  glow = true,
  icon,
}: GradientButtonProps) {
  return (
    <motion.div
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className="relative inline-flex"
    >
      {glow && !disabled && (
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity" />
      )}
      <Button
        type={type}
        size={size}
        disabled={disabled}
        onClick={onClick}
        className={cn(
          "relative bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-semibold shadow-xl hover:shadow-2xl hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 transition-all duration-300",
          glow && "shadow-blue-500/20",
          className
        )}
      >
        {icon && <span className="mr-2">{icon}</span>}
        {children}
      </Button>
    </motion.div>
  );
}
