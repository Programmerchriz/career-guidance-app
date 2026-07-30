import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

interface ThemeToggleProps {
  bg?: boolean;
};

export default function ThemeToggle({
  bg = true,
}: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle Theme"
      className={`relative flex items-center overflow-hidden rounded-xl ${bg ? "border border-border/60 bg-background/50 backdrop-blur-md hover:border-primary/50 justify-center hover:shadow-md h-11 w-11" : "ml-0.5 h-6 w-full px-auto"} transition-all duration-300 hover:cursor-pointer`}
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
