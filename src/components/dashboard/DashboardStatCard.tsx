import type { ComponentType } from "react";

import { Card } from "@/components/ui/card";

interface DashboardStatCardProps {
  title: string;
  value: number;
  description: string;
  icon: ComponentType<{
    className?: string;
  }>;
}

export default function DashboardStatCard({
  title,
  value,
  description,
  icon: Icon,
}: DashboardStatCardProps) {
  return (
    <Card className="border-border/60 p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4 px-2">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>

          <p className="mt-2 font-heading text-3xl font-semibold tracking-tight">
            {value}
          </p>

          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>

        <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Icon className="size-5" />
        </div>
      </div>
    </Card>
  );
}
