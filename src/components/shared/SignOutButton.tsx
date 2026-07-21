import { LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/providers/auth/useAuth";

export default function SignOutButton() {
  const { signOut } = useAuth();

  return (
    <Button variant="ghost" onClick={signOut}>
      <LogOut className="mr-2 h-4 w-4" />
      Sign Out
    </Button>
  );
}
