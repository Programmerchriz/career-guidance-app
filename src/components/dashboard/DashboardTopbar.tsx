import DashboardMobileNav from "./DashboardMobileNav";

import UserMenu from "@/components/shared/UserMenu";

export default function DashboardTopbar() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border/60 bg-background/85 px-4 backdrop-blur-xl sm:px-6 lg:justify-end lg:px-8">
      <DashboardMobileNav />

      <UserMenu />
    </header>
  );
}