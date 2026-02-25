import { cn } from "@/lib/utils";

const colors: Record<string, string> = {
  economic: "bg-emerald-400/15 text-emerald-200 border-emerald-200/30",
  political: "bg-violet-400/15 text-violet-200 border-violet-200/30",
  geographical: "bg-amber-400/15 text-amber-200 border-amber-200/30",
  moon: "bg-cyan-400/15 text-cyan-200 border-cyan-200/30",
  astrology: "bg-fuchsia-400/15 text-fuchsia-200 border-fuchsia-200/30",
};

export function Badge({ children, category }: { children: React.ReactNode; category?: string }) {
  return (
    <span className={cn("rounded-full border px-2 py-0.5 text-xs font-medium", category ? colors[category] : "")}>{children}</span>
  );
}
