import { cn } from "@/lib/utils";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "cyan" | "violet" | "fuchsia" | "emerald" | "amber" | "neutral";
};

const TONE: Record<NonNullable<BadgeProps["tone"]>, string> = {
  cyan: "bg-accent-cyan/10 text-accent-cyan border-accent-cyan/30",
  violet: "bg-accent-violet/15 text-violet-300 border-accent-violet/30",
  fuchsia: "bg-accent-fuchsia/15 text-fuchsia-300 border-accent-fuchsia/30",
  emerald: "bg-accent-emerald/15 text-emerald-300 border-accent-emerald/30",
  amber: "bg-accent-amber/15 text-amber-300 border-accent-amber/30",
  neutral: "bg-white/5 text-white/80 border-white/10",
};

export function Badge({ className, tone = "neutral", ...rest }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide uppercase",
        TONE[tone],
        className,
      )}
      {...rest}
    />
  );
}
