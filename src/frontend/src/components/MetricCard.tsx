import { Minus, TrendingDown, TrendingUp } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string;
  subValue?: string;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  variant?: "india" | "overseas" | "default";
  className?: string;
  "data-ocid"?: string;
}

const VARIANT_STYLES = {
  india: {
    value: "text-[oklch(var(--india-nett))]",
    icon: "text-[oklch(var(--india-nett))]",
    bg: "bg-[oklch(var(--india-nett)/0.06)] border-[oklch(var(--india-nett)/0.2)]",
  },
  overseas: {
    value: "text-[oklch(var(--overseas-usd))]",
    icon: "text-[oklch(var(--overseas-usd))]",
    bg: "bg-[oklch(var(--overseas-usd)/0.06)] border-[oklch(var(--overseas-usd)/0.2)]",
  },
  default: {
    value: "text-foreground",
    icon: "text-muted-foreground",
    bg: "bg-card border-border",
  },
};

export function MetricCard({
  label,
  value,
  subValue,
  trend,
  trendValue,
  variant = "default",
  className = "",
  "data-ocid": dataOcid,
}: MetricCardProps) {
  const styles = VARIANT_STYLES[variant];

  return (
    <div
      className={`rounded-lg border p-4 ${styles.bg} ${className}`}
      data-ocid={dataOcid}
    >
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1.5">
        {label}
      </p>
      <p
        className={`text-2xl font-display font-bold leading-none ${styles.value}`}
      >
        {value}
      </p>
      {(subValue || trendValue) && (
        <div className="flex items-center gap-2 mt-2">
          {subValue && (
            <p className="text-xs text-muted-foreground">{subValue}</p>
          )}
          {trendValue && trend && (
            <span
              className={`inline-flex items-center gap-0.5 text-xs font-medium ${
                trend === "up"
                  ? "text-emerald-400"
                  : trend === "down"
                    ? "text-red-400"
                    : "text-muted-foreground"
              }`}
            >
              {trend === "up" ? (
                <TrendingUp className="w-3 h-3" />
              ) : trend === "down" ? (
                <TrendingDown className="w-3 h-3" />
              ) : (
                <Minus className="w-3 h-3" />
              )}
              {trendValue}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default MetricCard;
