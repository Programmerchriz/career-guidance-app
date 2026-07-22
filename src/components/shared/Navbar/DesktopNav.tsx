import { useAuth } from "@/hooks/useAuth";

import NavLinks from "./NavLinks";
import UserMenu from "./UserMenu";
import ThemeToggle from "../ThemeToggle";
import { Button } from "@/components/ui/button";

export default function DesktopNav() {
  const { user } = useAuth();
  const isAuthenticated = !!user;

  return (
    <div className="hidden items-center gap-8 lg:flex">
      <nav className="flex items-center gap-8">
        <NavLinks />
      </nav>

      <ThemeToggle />
      
      {
        isAuthenticated ? (
          <UserMenu />
        ) : (
          <>
            <Button className="rounded-xl border py-3" variant="outline">
              Sign In
            </Button>

            <Button className="rounded-xl py-3" variant="default">
              Get Started
            </Button>
          </>
        )
      }

      {/* <Button className="rounded-xl border py-3" variant="outline">
        Sign In
      </Button>

      <Button className="rounded-xl py-3" variant="default">
        Get Started
      </Button> */}
    </div>
  );
}
