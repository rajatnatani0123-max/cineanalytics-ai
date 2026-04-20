import type { Verdict } from "../types";

interface VerdictBadgeProps {
  verdict: Verdict | undefined;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const VERDICT_STYLES: Record<Verdict, string> = {
  BLOCKBUSTER:
    "verdict-blockbuster border border-[oklch(var(--verdict-blockbuster)/0.4)]",
  HIT: "verdict-hit border border-[oklch(var(--verdict-hit)/0.4)]",
  AVERAGE: "verdict-average border border-[oklch(var(--verdict-average)/0.4)]",
  BELOW_AVERAGE:
    "verdict-below-avg border border-[oklch(var(--verdict-below-avg)/0.4)]",
  FLOP: "verdict-flop border border-[oklch(var(--verdict-flop)/0.4)]",
  DISASTER:
    "verdict-disaster border border-[oklch(var(--verdict-disaster)/0.5)]",
};

const VERDICT_LABELS: Record<Verdict, string> = {
  BLOCKBUSTER: "BLOCKBUSTER",
  HIT: "HIT",
  AVERAGE: "AVERAGE",
  BELOW_AVERAGE: "BELOW AVERAGE",
  FLOP: "FLOP",
  DISASTER: "DISASTER",
};

const SIZE_STYLES = {
  sm: "px-1.5 py-0.5 text-[10px] tracking-wider",
  md: "px-2.5 py-1 text-xs tracking-widest",
  lg: "px-3 py-1.5 text-sm tracking-widest",
};

export function VerdictBadge({
  verdict,
  size = "md",
  className = "",
}: VerdictBadgeProps) {
  if (!verdict) return null;
  return (
    <span
      className={`inline-flex items-center rounded font-semibold font-body ${SIZE_STYLES[size]} ${VERDICT_STYLES[verdict]} ${className}`}
      data-ocid="verdict.badge"
    >
      {VERDICT_LABELS[verdict]}
    </span>
  );
}

export default VerdictBadge;
