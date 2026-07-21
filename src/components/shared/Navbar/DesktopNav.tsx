import NavLinks from "./NavLinks";
import ThemeToggle from "../ThemeToggle";

export default function DesktopNav() {
  return (
    <div className="hidden items-center gap-8 lg:flex">
      <nav className="flex items-center gap-8">
        <NavLinks />
      </nav>

      <ThemeToggle />

      <button className="rounded-xl border px-5 py-2">Sign In</button>

      <button className="rounded-xl bg-primary px-5 py-2 text-primary-foreground">
        Get Started
      </button>
    </div>
  );
}
