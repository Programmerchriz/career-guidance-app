import { motion } from "framer-motion";
import { User, Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuGroup,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

import UserAvatar from "./UserAvatar";
import UserInfo from "./UserInfo";
import SignOutButton from "./SignOutButton";

import { useAuth } from "@/hooks/useAuth";
import ThemeToggle from "../ThemeToggle";

interface UserMenuProps {
    onNavigate?: () => void;
}

export default function UserMenu({
  onNavigate,
}: UserMenuProps) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const navigateTo = (path: string) => {
    onNavigate?.();
    navigate(path);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="rounded-2xl outline-none">
        <motion.div
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="cursor-pointer rounded-2xl p-1"
        >
          <UserAvatar
            image={user?.image}
            name={user?.name}
          />
        </motion.div>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-72 rounded-2xl">
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <div className="flex items-center gap-3">
              <UserAvatar image={user?.image} name={user?.name} />
              <UserInfo name={user?.name} email={user?.email} />
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem
            onClick={() => navigateTo("/profile")}
            className="hover:cursor-pointer"
          >
            <User className="mr-2 h-4 w-4" />
            My Profile
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => navigateTo("/profile")}
            className="hover:cursor-pointer"
          >
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </DropdownMenuItem>
          <DropdownMenuItem>
            <ThemeToggle bg={false} />
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem>
            <SignOutButton />
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
