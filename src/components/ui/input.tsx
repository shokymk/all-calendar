import { cn } from "@/lib/utils";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "h-10 w-full rounded-xl border border-white/25 bg-white/10 px-3 text-slate-100 placeholder:text-slate-400 outline-none backdrop-blur focus:ring-2 focus:ring-sky-300",
        props.className
      )}
    />
  );
}
