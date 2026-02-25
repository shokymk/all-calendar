import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-[0_20px_60px_-30px_rgba(15,23,42,0.8)]",
        className
      )}
      {...props}
    />
  );
}
