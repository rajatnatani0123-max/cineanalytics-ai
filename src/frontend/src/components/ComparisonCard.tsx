import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";
import type { ActorComparison, ComparisonResult, Movie } from "../types";
import { formatINR, formatUSD, toCrores } from "../utils/formatters";
import { VerdictBadge } from "./VerdictBadge";

interface ComparisonCardProps {
  film1: Movie;
  film2: Movie;
  result: ComparisonResult;
  actorComparison?: ActorComparison;
  animationDelay?: string;
}

// ─── Metric Row with animated delta bars ─────────────────────────────────────
function MetricRow({
  label,
  val1,
  val2,
  raw1,
  raw2,
  winner,
  delay = "0ms",
}: {
  label: string;
  val1: string;
  val2: string;
  raw1: number;
  raw2: number;
  winner: 1 | 2;
  delay?: string;
}) {
  const maxVal = Math.max(raw1, raw2, 1);
  const pct1 = (raw1 / maxVal) * 100;
  const pct2 = (raw2 / maxVal) * 100;

  return (
    <div
      className="py-2.5 border-b border-border/30 last:border-0 animate-clash-delta-appear"
      style={{ animationDelay: delay }}
      data-ocid="clash.metric_row"
    >
      <div className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground text-center mb-1.5 font-medium">
        {label}
      </div>
      <div className="grid grid-cols-[1fr_auto_1fr] gap-2 items-center">
        {/* Film 1 */}
        <div className="flex flex-col items-end gap-1">
          <span
            className={`font-mono font-semibold text-sm ${
              winner === 1
                ? "text-[oklch(var(--chart-1))]"
                : "text-muted-foreground/60"
            }`}
          >
            {winner === 1 && <span className="mr-1 text-[10px]">▲</span>}
            {val1}
          </span>
          <div className="w-full h-1 rounded-full bg-muted/40 overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${
                winner === 1
                  ? "bg-[oklch(var(--chart-1))]"
                  : "bg-muted-foreground/30"
              }`}
              initial={{ width: 0 }}
              animate={{ width: `${pct1}%` }}
              transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
            />
          </div>
        </div>
        {/* Center dot */}
        <div className="w-1.5 h-1.5 rounded-full bg-border flex-shrink-0" />
        {/* Film 2 */}
        <div className="flex flex-col items-start gap-1">
          <span
            className={`font-mono font-semibold text-sm ${
              winner === 2
                ? "text-[oklch(var(--chart-1))]"
                : "text-muted-foreground/60"
            }`}
          >
            {val2}
            {winner === 2 && <span className="ml-1 text-[10px]">▲</span>}
          </span>
          <div className="w-full h-1 rounded-full bg-muted/40 overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${
                winner === 2
                  ? "bg-[oklch(var(--chart-1))]"
                  : "bg-muted-foreground/30"
              }`}
              initial={{ width: 0 }}
              animate={{ width: `${pct2}%` }}
              transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ComparisonCard({
  film1,
  film2,
  result,
  actorComparison,
  animationDelay = "0ms",
}: ComparisonCardProps) {
  const net1 = toCrores(film1.india_net);
  const net2 = toCrores(film2.india_net);
  const ww1 = Number(film1.worldwide_gross ?? 0n);
  const ww2 = Number(film2.worldwide_gross ?? 0n);
  const budget1 = toCrores(film1.budget_inr);
  const budget2 = toCrores(film2.budget_inr);
  const imdb1 = film1.imdb_rating ?? 0;
  const imdb2 = film2.imdb_rating ?? 0;

  const metrics: Array<{
    label: string;
    val1: string;
    val2: string;
    raw1: number;
    raw2: number;
    winner: 1 | 2;
  }> = [
    {
      label: "India Net",
      val1: formatINR(film1.india_net),
      val2: formatINR(film2.india_net),
      raw1: net1,
      raw2: net2,
      winner: net1 >= net2 ? 1 : 2,
    },
    {
      label: "Worldwide",
      val1: formatUSD(film1.worldwide_gross),
      val2: formatUSD(film2.worldwide_gross),
      raw1: ww1,
      raw2: ww2,
      winner: ww1 >= ww2 ? 1 : 2,
    },
    {
      label: "Budget",
      val1: formatINR(film1.budget_inr),
      val2: formatINR(film2.budget_inr),
      raw1: budget1,
      raw2: budget2,
      // Lower budget = winner (more efficient)
      winner: budget1 <= budget2 ? 1 : 2,
    },
    {
      label: "ROI",
      val1: `${result.roi1.toFixed(0)}%`,
      val2: `${result.roi2.toFixed(0)}%`,
      raw1: result.roi1,
      raw2: result.roi2,
      winner: result.roi1 >= result.roi2 ? 1 : 2,
    },
    {
      label: "IMDb",
      val1: imdb1 > 0 ? `${imdb1.toFixed(1)}★` : "—",
      val2: imdb2 > 0 ? `${imdb2.toFixed(1)}★` : "—",
      raw1: imdb1,
      raw2: imdb2,
      winner: imdb1 >= imdb2 ? 1 : 2,
    },
    {
      label: "Audience",
      val1: film1.audience_score != null ? `${film1.audience_score}%` : "—",
      val2: film2.audience_score != null ? `${film2.audience_score}%` : "—",
      raw1: film1.audience_score ?? 0,
      raw2: film2.audience_score ?? 0,
      winner:
        (film1.audience_score ?? 0) >= (film2.audience_score ?? 0) ? 1 : 2,
    },
  ];

  // Count wins
  const wins1 = metrics.filter((m) => m.winner === 1).length;
  const wins2 = metrics.filter((m) => m.winner === 2).length;
  const overallWinner = wins1 >= wins2 ? 1 : 2;

  return (
    <motion.div
      className="surface-elevated rounded-xl overflow-hidden"
      style={{ animationDelay }}
      data-ocid="clash.card"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.34, 1.1, 0.64, 1] }}
    >
      {/* ── Split-panel header ─────────────────────────────────────────── */}
      <div className="grid grid-cols-2 divide-x divide-border">
        {/* Film 1 header */}
        <div
          className={`p-4 transition-all duration-300 ${
            overallWinner === 1
              ? "bg-[oklch(var(--chart-1)/0.08)] border-b-2 border-[oklch(var(--chart-1)/0.4)]"
              : "bg-muted/10 border-b-2 border-border/30"
          }`}
        >
          <div className="flex flex-col gap-1.5">
            {actorComparison && (
              <Badge
                variant="outline"
                className="self-start text-[10px] text-muted-foreground border-border/50"
              >
                {actorComparison.actor1}
              </Badge>
            )}
            <h3
              className="font-display font-bold text-sm sm:text-base text-foreground leading-tight line-clamp-2"
              title={film1.title}
            >
              {film1.title}
            </h3>
            <div className="flex items-center gap-2 flex-wrap">
              <VerdictBadge verdict={film1.verdict} size="sm" />
              <span className="text-[11px] text-muted-foreground">
                {film1.release_year}
              </span>
              {overallWinner === 1 && (
                <span className="text-amber-400 text-xs font-semibold animate-clash-fade-in">
                  🏆 Winner
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Film 2 header */}
        <div
          className={`p-4 transition-all duration-300 ${
            overallWinner === 2
              ? "bg-[oklch(var(--chart-1)/0.08)] border-b-2 border-[oklch(var(--chart-1)/0.4)]"
              : "bg-muted/10 border-b-2 border-border/30"
          }`}
        >
          <div className="flex flex-col gap-1.5 items-end text-right">
            {actorComparison && (
              <Badge
                variant="outline"
                className="self-end text-[10px] text-muted-foreground border-border/50"
              >
                {actorComparison.actor2}
              </Badge>
            )}
            <h3
              className="font-display font-bold text-sm sm:text-base text-foreground leading-tight line-clamp-2"
              title={film2.title}
            >
              {film2.title}
            </h3>
            <div className="flex items-center gap-2 flex-wrap justify-end">
              <span className="text-[11px] text-muted-foreground">
                {film2.release_year}
              </span>
              <VerdictBadge verdict={film2.verdict} size="sm" />
              {overallWinner === 2 && (
                <span className="text-amber-400 text-xs font-semibold animate-clash-fade-in">
                  Winner 🏆
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── VS divider ────────────────────────────────────────────────── */}
      <div className="flex items-center justify-center bg-muted/20 py-1.5 border-b border-border/30">
        <span className="text-[11px] font-display font-bold text-primary/80 tracking-widest uppercase">
          VS
        </span>
      </div>

      {/* ── Metric rows ───────────────────────────────────────────────── */}
      <div className="px-4 py-1">
        {metrics.map((m, i) => (
          <MetricRow
            key={m.label}
            label={m.label}
            val1={m.val1}
            val2={m.val2}
            raw1={m.raw1}
            raw2={m.raw2}
            winner={m.winner}
            delay={`${i * 80}ms`}
          />
        ))}
      </div>

      {/* ── Actor career metrics (if available) ───────────────────────── */}
      {actorComparison && (
        <div className="px-4 pb-4 pt-2 bg-muted/10 border-t border-border/30">
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2 font-medium">
            Actor Career
          </p>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                {
                  label: "Revenue",
                  val1: `₹${(actorComparison.careerRevenue1 / 100).toFixed(0)}B`,
                  val2: `₹${(actorComparison.careerRevenue2 / 100).toFixed(0)}B`,
                  winner: actorComparison.winnerPerMetric.careerRevenue,
                },
                {
                  label: "Films",
                  val1: String(actorComparison.filmographyCount1),
                  val2: String(actorComparison.filmographyCount2),
                  winner: actorComparison.winnerPerMetric.filmographyCount,
                },
                {
                  label: "Avg Rating",
                  val1: actorComparison.avgRating1.toFixed(1),
                  val2: actorComparison.avgRating2.toFixed(1),
                  winner: actorComparison.winnerPerMetric.avgRating,
                },
              ] as Array<{
                label: string;
                val1: string;
                val2: string;
                winner: 1 | 2;
              }>
            ).map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-[10px] text-muted-foreground mb-1">
                  {stat.label}
                </p>
                <div className="flex items-center justify-center gap-1.5 text-xs">
                  <span
                    className={`font-mono font-semibold ${
                      stat.winner === 1
                        ? "text-[oklch(var(--chart-1))]"
                        : "text-muted-foreground/60"
                    }`}
                  >
                    {stat.val1}
                  </span>
                  <span className="text-border/60">·</span>
                  <span
                    className={`font-mono font-semibold ${
                      stat.winner === 2
                        ? "text-[oklch(var(--chart-1))]"
                        : "text-muted-foreground/60"
                    }`}
                  >
                    {stat.val2}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Win tally footer ──────────────────────────────────────────── */}
      <div className="grid grid-cols-2 divide-x divide-border border-t border-border/30">
        <div
          className={`text-center py-2.5 text-sm font-display font-bold transition-all duration-300 ${
            overallWinner === 1
              ? "text-[oklch(var(--chart-1))] bg-[oklch(var(--chart-1)/0.08)]"
              : "text-muted-foreground"
          }`}
        >
          {wins1} wins {overallWinner === 1 && "🏆"}
        </div>
        <div
          className={`text-center py-2.5 text-sm font-display font-bold transition-all duration-300 ${
            overallWinner === 2
              ? "text-[oklch(var(--chart-1))] bg-[oklch(var(--chart-1)/0.08)]"
              : "text-muted-foreground"
          }`}
        >
          {overallWinner === 2 && "🏆"} {wins2} wins
        </div>
      </div>
    </motion.div>
  );
}
