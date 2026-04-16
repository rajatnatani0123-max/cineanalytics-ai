import type { Verdict } from "../types";

interface VerdictBadgeProps {
  verdict: Verdict | undefined;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const VERDICT_STYLES: Record<Verdict, string> = {
  BLOCKBUSTER:
    "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40",
  HIT: "bg-teal-500/20 text-teal-400 border border-teal-500/40",
  AVERAGE: "bg-amber-500/20 text-amber-400 border border-amber-500/40",
  BELOW_AVERAGE: "bg-orange-500/20 text-orange-400 border border-orange-500/40",
  FLOP: "bg-red-500/20 text-red-400 border border-red-500/40",
  DISASTER: "bg-rose-900/30 text-rose-400 border border-rose-500/40",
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
