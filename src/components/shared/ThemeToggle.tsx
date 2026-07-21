import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle Theme"
      className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-border/60 bg-background/50 backdrop-blur-md transition-all duration-300 hover:border-primary/50 hover:shadow-md hover:cursor-pointer"
    >
      <Sun
        className={`
          absolute h-5 w-5 transition-all duration-500
          ${theme === "light" ? "rotate-0 scale-100" : "-rotate-90 scale-0"}
        `}
      />

      <Moon
        className={`
          absolute h-5 w-5 transition-all duration-500
          ${theme === "dark" ? "rotate-0 scale-100" : "rotate-90 scale-0"}
        `}
      />
    </button>
  );
}
