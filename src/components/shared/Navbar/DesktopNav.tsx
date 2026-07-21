import NavLinks from "./NavLinks";
import ThemeToggle from "../ThemeToggle";
import { Button } from "@/components/ui/button";

export default function DesktopNav() {
  return (
    <div className="hidden items-center gap-8 lg:flex">
      <nav className="flex items-center gap-8">
        <NavLinks />
      </nav>

      <ThemeToggle />

      <Button className="rounded-xl border py-3" variant="outline">
        Sign In
      </Button>

      <Button className="rounded-xl py-3" variant="default">
        Get Started
      </Button>
    </div>
  );
}
