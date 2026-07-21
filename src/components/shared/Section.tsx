import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export default function Section({ children, className, id }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("mx-auto max-w-7xl px-6 lg:px-8", className)}
    >
      {children}
    </section>
  );
}
