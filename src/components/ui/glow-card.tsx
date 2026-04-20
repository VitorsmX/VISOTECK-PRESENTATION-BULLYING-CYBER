import { cn } from "@/lib/utils";

type GlowCardProps = {
  children: React.ReactNode;
  className?: string;
};

export function GlowCard({ children, className }: GlowCardProps) {
  return (
    <div
      className={cn(
        "glass-panel relative rounded-3xl border border-white/9 bg-panel px-5 py-5",
        className,
      )}
    >
      {children}
    </div>
  );
}
