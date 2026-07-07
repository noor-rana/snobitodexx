"use client";

import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "@/app/providers";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="relative rounded-xl"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      <motion.div
        initial={false}
        animate={{ rotate: theme === "dark" ? 180 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <Sun
          className={cn(
            "h-[1.2rem] w-[1.2rem] transition-all",
            theme === "dark" ? "opacity-0 scale-0 absolute" : "opacity-100 scale-100"
          )}
        />
        <Moon
          className={cn(
            "h-[1.2rem] w-[1.2rem] transition-all",
            theme === "dark" ? "opacity-100 scale-100" : "opacity-0 scale-0 absolute"
          )}
        />
      </motion.div>
    </Button>
  );
}
