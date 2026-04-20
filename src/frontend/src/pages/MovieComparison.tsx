import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Film, GitCompare, Trophy } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { VerdictBadge } from "../components/VerdictBadge";
import { SAMPLE_MOVIES } from "../hooks/useMovies";
import type { ComparisonResult, Movie } from "../types";
import {
  formatINR,
  formatUSD,
  toCrores,
  toMillions,
} from "../utils/formatters";

// ─── Client-side comparison builder ──────────────────────────────────────────
function buildComparison(a: Movie, b: Movie): ComparisonResult {
  const budgetA = Number(a.budget_inr ?? 0n);
  const budgetB = Number(b.budget_inr ?? 0n);
  const netA = Number(a.india_net ?? 0n);
  const netB = Number(b.india_net ?? 0n);
  const wwA = Number(a.worldwide_gross ?? 0n);
  const wwB = Number(b.worldwide_gross ?? 0n);
  const roi1 = budgetA > 0 ? (netA / budgetA) * 100 : 0;
  const roi2 = budgetB > 0 ? (netB / budgetB) * 100 : 0;
  return {
    movie1: a,
    movie2: b,
    roi1,
    roi2,
    roi_diff: roi1 - roi2,
    budget_diff: budgetA - budgetB,
    worldwide_diff: wwA - wwB,
    opening_weekend1: 0,
    opening_weekend2: 0,
  };
}

export function MovieComparison() {
  const movies = SAMPLE_MOVIES;

  const [idA, setIdA] = useState<string>(movies[0]?.movie_id.toString() ?? "");
  const [idB, setIdB] = useState<string>(movies[1]?.movie_id.toString() ?? "");
  const [hasCompared, setHasCompared] = useState(false);

  const movieA = useMemo(
    () => movies.find((m) => m.movie_id.toString() === idA),
    [idA, movies],
  );
  const movieB = useMemo(
    () => movies.find((m) => m.movie_id.toString() === idB),
    [idB, movies],
  );

  const comparison = useMemo<ComparisonResult | undefined>(() => {
    if (!hasCompared || !movieA || !movieB) return undefined;
    return buildComparison(movieA, movieB);
  }, [hasCompared, movieA, movieB]);

  const handleCompare = () => {
    if (idA && idB && idA !== idB) setHasCompared(true);
  };

  const canCompare = !!idA && !!idB && idA !== idB;

  return (
    <div
      className="container max-w-7xl mx-auto px-4 sm:px-6 py-8"
      data-ocid="compare.page"
    >
      {/* Header */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center gap-2 mb-1">
          <GitCompare className="w-5 h-5 text-primary" />
          <h1 className="font-display text-3xl font-bold text-foreground">
            Movie Comparison
          </h1>
        </div>
        <p className="text-muted-foreground text-sm">
          Side-by-side box office analytics for any two films
        </p>
      </motion.div>

      {/* Selector */}
      <motion.div
        className="rounded-xl border border-border bg-card p-5 mb-6"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        data-ocid="compare.selector.panel"
      >
        <div className="flex flex-col sm:flex-row items-end gap-4">
          {/* Film A */}
          <div className="flex-1 space-y-1.5">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Film A
            </p>
            <Select
              value={idA}
              onValueChange={(v) => {
                setIdA(v);
                setHasCompared(false);
              }}
            >
              <SelectTrigger
                className="bg-card border-border"
                data-ocid="compare.movie_a.select"
                aria-label="Select Film A"
              >
                <SelectValue placeholder="Select film A…" />
              </SelectTrigger>
              <SelectContent>
                {movies.map((m) => (
                  <SelectItem
                    key={m.movie_id.toString()}
                    value={m.movie_id.toString()}
                  >
                    {m.title} ({m.release_year})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* VS badge */}
          <div className="flex-shrink-0 pb-0.5">
            <div className="w-8 h-8 rounded-full bg-muted/40 border border-border flex items-center justify-center">
              <span className="text-xs font-bold text-muted-foreground">
                VS
              </span>
            </div>
          </div>

          {/* Film B */}
          <div className="flex-1 space-y-1.5">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Film B
            </p>
            <Select
              value={idB}
              onValueChange={(v) => {
                setIdB(v);
                setHasCompared(false);
              }}
            >
              <SelectTrigger
                className="bg-card border-border"
                data-ocid="compare.movie_b.select"
                aria-label="Select Film B"
              >
                <SelectValue placeholder="Select film B…" />
              </SelectTrigger>
              <SelectContent>
                {movies
                  .filter((m) => m.movie_id.toString() !== idA)
                  .map((m) => (
                    <SelectItem
                      key={m.movie_id.toString()}
                      value={m.movie_id.toString()}
                    >
                      {m.title} ({m.release_year})
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>

          <Button
            onClick={handleCompare}
            disabled={!canCompare}
            className="flex-shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
            data-ocid="compare.submit_button"
          >
            <GitCompare className="w-4 h-4 mr-2" />
            Compare
          </Button>
        </div>

        {/* Selected film previews */}
        {(movieA || movieB) && (
          <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-border/40">
            <FilmPreviewPill movie={movieA} side="A" />
            <FilmPreviewPill movie={movieB} side="B" />
          </div>
        )}
      </motion.div>

      {/* Empty state / Results */}
      <AnimatePresence mode="wait">
        {!hasCompared ? (
          <motion.div
            key="empty"
            className="flex flex-col items-center justify-center py-16 gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-ocid="compare.empty_state"
          >
            <div className="w-14 h-14 rounded-full bg-muted/40 border border-border flex items-center justify-center">
              <GitCompare className="w-6 h-6 text-muted-foreground/40" />
            </div>
            <div className="text-center">
              <h3 className="font-display font-semibold text-foreground mb-1">
                Select two films to compare
              </h3>
              <p className="text-sm text-muted-foreground">
                Choose films from the dropdowns above and click Compare
              </p>
            </div>
          </motion.div>
        ) : comparison ? (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ComparisonResults comparison={comparison} />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

// ─── Film preview pill shown after selection ──────────────────────────────────
function FilmPreviewPill({
  movie,
  side,
}: { movie: Movie | undefined; side: "A" | "B" }) {
  const isA = side === "A";
  if (!movie) {
    return (
      <div className="rounded-lg border border-dashed border-border/40 p-3 flex items-center gap-2 opacity-40">
        <Film className="w-4 h-4 text-muted-foreground/40 flex-shrink-0" />
        <span className="text-xs text-muted-foreground">
          Film {side} not selected
        </span>
      </div>
    );
  }
  return (
    <div
      className={`rounded-lg border p-3 flex items-center gap-2.5 ${isA ? "border-primary/30 bg-primary/5" : "border-secondary/30 bg-secondary/5"}`}
    >
      <div
        className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 border ${isA ? "bg-primary/20 border-primary/40 text-primary" : "bg-secondary/20 border-secondary/40 text-secondary-foreground"}`}
      >
        {side}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold text-foreground truncate">
          {movie.title}
        </p>
        <p className="text-[10px] text-muted-foreground">
          {movie.release_year} · {movie.primary_language}
        </p>
      </div>
      {movie.verdict && <VerdictBadge verdict={movie.verdict} size="sm" />}
    </div>
  );
}

// ─── Comparison Results ───────────────────────────────────────────────────────
function ComparisonResults({ comparison }: { comparison: ComparisonResult }) {
  const { movie1, movie2 } = comparison;

  const winner_india_net: "A" | "B" | "TIE" =
    (movie1.india_net ?? 0n) > (movie2.india_net ?? 0n)
      ? "A"
      : (movie2.india_net ?? 0n) > (movie1.india_net ?? 0n)
        ? "B"
        : "TIE";
  const winner_worldwide: "A" | "B" | "TIE" =
    (movie1.worldwide_gross ?? 0n) > (movie2.worldwide_gross ?? 0n)
      ? "A"
      : (movie2.worldwide_gross ?? 0n) > (movie1.worldwide_gross ?? 0n)
        ? "B"
        : "TIE";

  const statRows = [
    {
      label: "India Nett",
      a: formatINR(movie1.india_net),
      b: formatINR(movie2.india_net),
      winner: winner_india_net,
      aRaw: Number(movie1.india_net ?? 0n),
      bRaw: Number(movie2.india_net ?? 0n),
    },
    {
      label: "India Gross",
      a: formatINR(movie1.india_gross),
      b: formatINR(movie2.india_gross),
      winner:
        (movie1.india_gross ?? 0n) >= (movie2.india_gross ?? 0n)
          ? ("A" as const)
          : ("B" as const),
      aRaw: Number(movie1.india_gross ?? 0n),
      bRaw: Number(movie2.india_gross ?? 0n),
    },
    {
      label: "Overseas",
      a: formatUSD(movie1.overseas_gross),
      b: formatUSD(movie2.overseas_gross),
      winner:
        (movie1.overseas_gross ?? 0n) >= (movie2.overseas_gross ?? 0n)
          ? ("A" as const)
          : ("B" as const),
      aRaw: Number(movie1.overseas_gross ?? 0n),
      bRaw: Number(movie2.overseas_gross ?? 0n),
    },
    {
      label: "Worldwide",
      a: formatUSD(movie1.worldwide_gross),
      b: formatUSD(movie2.worldwide_gross),
      winner: winner_worldwide,
      aRaw: Number(movie1.worldwide_gross ?? 0n),
      bRaw: Number(movie2.worldwide_gross ?? 0n),
    },
    {
      label: "Budget",
      a: formatINR(movie1.budget_inr),
      b: formatINR(movie2.budget_inr),
      // Lower budget = more efficient; mark lower as winner
      winner:
        (movie1.budget_inr ?? 0n) <= (movie2.budget_inr ?? 0n)
          ? ("A" as const)
          : ("B" as const),
      aRaw: Number(movie1.budget_inr ?? 0n),
      bRaw: Number(movie2.budget_inr ?? 0n),
    },
    {
      label: "ROI",
      a: `${comparison.roi1.toFixed(0)}%`,
      b: `${comparison.roi2.toFixed(0)}%`,
      winner:
        comparison.roi1 >= comparison.roi2 ? ("A" as const) : ("B" as const),
      aRaw: comparison.roi1,
      bRaw: comparison.roi2,
    },
    {
      label: "IMDb",
      a: movie1.imdb_rating != null ? movie1.imdb_rating.toFixed(1) : "—",
      b: movie2.imdb_rating != null ? movie2.imdb_rating.toFixed(1) : "—",
      winner:
        (movie1.imdb_rating ?? 0) >= (movie2.imdb_rating ?? 0)
          ? ("A" as const)
          : ("B" as const),
      aRaw: movie1.imdb_rating ?? 0,
      bRaw: movie2.imdb_rating ?? 0,
    },
    {
      label: "Audience Score",
      a: movie1.audience_score != null ? `${movie1.audience_score}%` : "—",
      b: movie2.audience_score != null ? `${movie2.audience_score}%` : "—",
      winner:
        (movie1.audience_score ?? 0) >= (movie2.audience_score ?? 0)
          ? ("A" as const)
          : ("B" as const),
      aRaw: movie1.audience_score ?? 0,
      bRaw: movie2.audience_score ?? 0,
    },
    {
      label: "Critic Score",
      a: movie1.critic_score != null ? `${movie1.critic_score}%` : "—",
      b: movie2.critic_score != null ? `${movie2.critic_score}%` : "—",
      winner:
        (movie1.critic_score ?? 0) >= (movie2.critic_score ?? 0)
          ? ("A" as const)
          : ("B" as const),
      aRaw: movie1.critic_score ?? 0,
      bRaw: movie2.critic_score ?? 0,
    },
  ];

  const winsA = statRows.filter((r) => r.winner === "A").length;
  const winsB = statRows.filter((r) => r.winner === "B").length;

  // Bar chart data
  const barData = [
    {
      metric: "India Nett",
      [movie1.title]: Math.round(toCrores(movie1.india_net) * 10) / 10,
      [movie2.title]: Math.round(toCrores(movie2.india_net) * 10) / 10,
    },
    {
      metric: "India Gross",
      [movie1.title]: Math.round(toCrores(movie1.india_gross) * 10) / 10,
      [movie2.title]: Math.round(toCrores(movie2.india_gross) * 10) / 10,
    },
    {
      metric: "Worldwide",
      [movie1.title]: Math.round(toMillions(movie1.worldwide_gross) * 10) / 10,
      [movie2.title]: Math.round(toMillions(movie2.worldwide_gross) * 10) / 10,
    },
  ];

  // Radar chart
  const radarData = [
    {
      subject: "India Nett",
      A: toCrores(movie1.india_net),
      B: toCrores(movie2.india_net),
    },
    {
      subject: "Overseas",
      A: toMillions(movie1.overseas_gross),
      B: toMillions(movie2.overseas_gross),
    },
    {
      subject: "Audience",
      A: movie1.audience_score ?? 0,
      B: movie2.audience_score ?? 0,
    },
    {
      subject: "Critics",
      A: movie1.critic_score ?? 0,
      B: movie2.critic_score ?? 0,
    },
    {
      subject: "IMDb",
      A: (movie1.imdb_rating ?? 0) * 10,
      B: (movie2.imdb_rating ?? 0) * 10,
    },
  ];

  return (
    <div data-ocid="compare.results.panel" className="space-y-6">
      {/* Film summary cards */}
      <motion.div
        className="grid grid-cols-2 gap-4"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <MovieSummaryCard
          movie={movie1}
          side="A"
          wins={winsA}
          isOverallWinner={winsA >= winsB}
        />
        <MovieSummaryCard
          movie={movie2}
          side="B"
          wins={winsB}
          isOverallWinner={winsB > winsA}
        />
      </motion.div>

      {/* Head-to-head metrics table */}
      <motion.div
        className="rounded-xl border border-border bg-card p-5"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        data-ocid="compare.stats.table"
      >
        <h3 className="font-display font-semibold text-foreground mb-4">
          Head-to-Head Metrics
        </h3>

        {/* Column headers */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 mb-2 pb-2 border-b border-border/30">
          <div className="text-right">
            <span className="text-[11px] font-semibold text-primary uppercase tracking-wider">
              {movie1.title.length > 14
                ? `${movie1.title.slice(0, 14)}…`
                : movie1.title}
            </span>
          </div>
          <span className="w-24" />
          <div className="text-left">
            <span className="text-[11px] font-semibold text-secondary-foreground uppercase tracking-wider">
              {movie2.title.length > 14
                ? `${movie2.title.slice(0, 14)}…`
                : movie2.title}
            </span>
          </div>
        </div>

        <div className="space-y-0">
          {statRows.map((row, i) => (
            <motion.div
              key={row.label}
              className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-2.5 border-b border-border/20 last:border-0"
              data-ocid={`compare.stat.${i + 1}`}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.04, duration: 0.3 }}
            >
              {/* Film A value */}
              <div
                className={`text-right flex items-center justify-end gap-1.5 ${row.winner === "A" ? "text-primary font-bold" : "text-muted-foreground"}`}
              >
                <span className="font-body text-sm">{row.a}</span>
                {row.winner === "A" && (
                  <Trophy className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                )}
              </div>

              {/* Metric label + delta bar */}
              <div className="w-24 flex flex-col items-center gap-1">
                <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider text-center leading-tight">
                  {row.label}
                </span>
                {/* Delta bar */}
                {row.aRaw > 0 || row.bRaw > 0 ? (
                  <div className="w-full h-1 rounded-full bg-muted/40 overflow-hidden flex">
                    <motion.div
                      className="h-full bg-primary rounded-l-full"
                      style={{
                        width: `${(row.aRaw / Math.max(row.aRaw, row.bRaw, 1)) * 50}%`,
                      }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.2 + i * 0.04, duration: 0.5 }}
                    />
                    <motion.div
                      className="h-full bg-secondary rounded-r-full ml-auto"
                      style={{
                        width: `${(row.bRaw / Math.max(row.aRaw, row.bRaw, 1)) * 50}%`,
                      }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.2 + i * 0.04, duration: 0.5 }}
                    />
                  </div>
                ) : null}
              </div>

              {/* Film B value */}
              <div
                className={`text-left flex items-center gap-1.5 ${row.winner === "B" ? "text-secondary font-bold" : "text-muted-foreground"}`}
              >
                {row.winner === "B" && (
                  <Trophy className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                )}
                <span className="font-body text-sm">{row.b}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Win tally footer */}
        <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-border/30">
          <div
            className={`text-center py-2 rounded-lg font-display font-bold text-sm ${winsA >= winsB ? "bg-primary/10 text-primary border border-primary/20" : "bg-muted/20 text-muted-foreground"}`}
            data-ocid="compare.wins_a"
          >
            {winsA} wins {winsA >= winsB && "🏆"}
          </div>
          <div
            className={`text-center py-2 rounded-lg font-display font-bold text-sm ${winsB > winsA ? "bg-secondary/10 text-secondary border border-secondary/20" : "bg-muted/20 text-muted-foreground"}`}
            data-ocid="compare.wins_b"
          >
            {winsB > winsA && "🏆 "}
            {winsB} wins
          </div>
        </div>
      </motion.div>

      {/* Charts row */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.4 }}
      >
        <div
          className="rounded-xl border border-border bg-card p-4 sm:p-5"
          data-ocid="compare.bar_chart.panel"
        >
          <h3 className="font-display font-semibold text-foreground mb-4 text-sm">
            Revenue Comparison
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart
              data={barData}
              margin={{ top: 4, right: 8, bottom: 0, left: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(var(--border))"
              />
              <XAxis
                dataKey="metric"
                tick={{ fill: "oklch(var(--muted-foreground))", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "oklch(var(--muted-foreground))", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                width={36}
              />
              <Tooltip
                contentStyle={{
                  background: "oklch(var(--card))",
                  border: "1px solid oklch(var(--border))",
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar
                dataKey={movie1.title}
                fill="oklch(var(--primary))"
                radius={[3, 3, 0, 0]}
                maxBarSize={40}
              />
              <Bar
                dataKey={movie2.title}
                fill="oklch(var(--secondary))"
                radius={[3, 3, 0, 0]}
                maxBarSize={40}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div
          className="rounded-xl border border-border bg-card p-4 sm:p-5"
          data-ocid="compare.radar_chart.panel"
        >
          <h3 className="font-display font-semibold text-foreground mb-4 text-sm">
            Performance Radar
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="oklch(var(--border))" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: "oklch(var(--muted-foreground))", fontSize: 11 }}
              />
              <Radar
                name={movie1.title}
                dataKey="A"
                stroke="oklch(var(--primary))"
                fill="oklch(var(--primary))"
                fillOpacity={0.2}
              />
              <Radar
                name={movie2.title}
                dataKey="B"
                stroke="oklch(var(--secondary))"
                fill="oklch(var(--secondary))"
                fillOpacity={0.2}
              />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  background: "oklch(var(--card))",
                  border: "1px solid oklch(var(--border))",
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Movie Summary Card ───────────────────────────────────────────────────────
function MovieSummaryCard({
  movie,
  side,
  wins,
  isOverallWinner,
}: {
  movie: Movie;
  side: "A" | "B";
  wins: number;
  isOverallWinner: boolean;
}) {
  const isA = side === "A";
  return (
    <motion.div
      className={`rounded-xl border p-4 transition-all duration-300 ${
        isA
          ? "border-primary/40 bg-primary/5"
          : "border-secondary/40 bg-secondary/5"
      } ${isOverallWinner ? "ring-1 ring-amber-400/30" : ""}`}
      data-ocid={`compare.movie_${side.toLowerCase()}.card`}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold font-display border ${
            isA
              ? "bg-primary/20 border-primary/40 text-primary"
              : "bg-secondary/20 border-secondary/40 text-secondary-foreground"
          }`}
        >
          {side}
        </div>
        <div className="flex items-center gap-1.5">
          {isOverallWinner && (
            <span className="text-amber-400 text-sm">🏆</span>
          )}
          {movie.verdict && <VerdictBadge verdict={movie.verdict} size="sm" />}
        </div>
      </div>

      <h3 className="font-display font-bold text-foreground text-base leading-tight mb-1 line-clamp-2">
        {movie.title}
      </h3>
      <p className="text-xs text-muted-foreground mb-3">
        {movie.primary_language} · {movie.release_year}
        {movie.director && ` · ${movie.director}`}
      </p>

      <div className="space-y-2">
        <MetricLine
          label="India Nett"
          value={formatINR(movie.india_net)}
          accent={isA ? "primary" : "secondary"}
        />
        <MetricLine
          label="Worldwide"
          value={formatUSD(movie.worldwide_gross)}
          accent="muted"
        />
        {movie.imdb_rating && (
          <MetricLine
            label="IMDb"
            value={`${movie.imdb_rating.toFixed(1)} ★`}
            accent="muted"
          />
        )}
        {movie.audience_score && (
          <MetricLine
            label="Audience"
            value={`${movie.audience_score}%`}
            accent="muted"
          />
        )}
      </div>

      <div className="mt-3 pt-3 border-t border-border/30 flex items-center justify-between">
        <span className="text-xs text-muted-foreground">Wins</span>
        <span
          className={`font-display font-bold text-sm ${
            isOverallWinner ? "text-amber-400" : "text-muted-foreground"
          }`}
        >
          {wins}
        </span>
      </div>

      {movie.lead_cast.length > 0 && (
        <div className="mt-2 flex items-center gap-1">
          <Film className="w-3.5 h-3.5 text-muted-foreground/60 flex-shrink-0" />
          <p className="text-xs text-muted-foreground truncate">
            {movie.lead_cast[0]}
            {movie.lead_cast.length > 1 && (
              <span className="text-muted-foreground/50">
                {` +${movie.lead_cast.length - 1}`}
              </span>
            )}
          </p>
        </div>
      )}
    </motion.div>
  );
}

function MetricLine({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent: "primary" | "secondary" | "muted";
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span
        className={`font-bold text-sm font-display ${
          accent === "primary"
            ? "text-primary"
            : accent === "secondary"
              ? "text-secondary-foreground"
              : "text-foreground"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

export default MovieComparison;
