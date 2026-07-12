import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type GlassPanelProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Adds a soft cyan->violet glow ring */
  glow?: boolean;
  /** Increases blur and contrast — use for foreground panels */
  strong?: boolean;
};

/**
 * The signature surface of the entire portfolio.
 * Use this for every floating card, every modal, every nav.
 */
export const GlassPanel = forwardRef<HTMLDivElement, GlassPanelProps>(
  ({ className, glow, strong, children, ...rest }, ref) => (
    <div
      ref={ref}
      className={cn(
        "relative rounded-2xl border border-white/10 backdrop-blur-2xl",
        strong ? "bg-[#080b1f]/85" : "bg-[#080b1f]/70",
        glow && "glow-ring",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_30px_60px_-20px_rgba(0,0,0,0.65)]",
        className,
      )}
      {...rest}
    >
      {/* subtle inner highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      {children}
    </div>
  ),
);
GlassPanel.displayName = "GlassPanel";
