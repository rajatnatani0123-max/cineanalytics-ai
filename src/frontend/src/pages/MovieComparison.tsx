import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Film, GitCompare, TrendingUp, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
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
import { PageLoader } from "../components/LoadingSpinner";
import { VerdictBadge } from "../components/VerdictBadge";
import { useCompareMovies, useListMovies } from "../hooks/useMovies";
import type { Movie } from "../types";
import {
  formatINR,
  formatUSD,
  toCrores,
  toMillions,
} from "../utils/formatters";

export function MovieComparison() {
  const { data: movies = [], isLoading } = useListMovies();
  const [idA, setIdA] = useState<string>(movies[0]?.movie_id.toString() ?? "");
  const [idB, setIdB] = useState<string>(movies[1]?.movie_id.toString() ?? "");
  const [comparing, setComparing] = useState(false);

  const movieIdA = comparing && idA ? BigInt(idA) : undefined;
  const movieIdB = comparing && idB ? BigInt(idB) : undefined;
  const { data: comparison, isLoading: isComparing } = useCompareMovies(
    movieIdA,
    movieIdB,
  );

  if (isLoading) return <PageLoader />;

  const handleCompare = () => {
    if (idA && idB && idA !== idB) setComparing(true);
  };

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
          <div className="flex-1 space-y-1.5">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Film A
            </p>
            <Select
              value={idA}
              onValueChange={(v) => {
                setIdA(v);
                setComparing(false);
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

          <div className="flex-shrink-0 pb-0.5">
            <div className="w-8 h-8 rounded-full bg-muted/40 border border-border flex items-center justify-center">
              <span className="text-xs font-bold text-muted-foreground">
                VS
              </span>
            </div>
          </div>

          <div className="flex-1 space-y-1.5">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Film B
            </p>
            <Select
              value={idB}
              onValueChange={(v) => {
                setIdB(v);
                setComparing(false);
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
            disabled={!idA || !idB || idA === idB || isComparing}
            className="flex-shrink-0 bg-primary text-primary-foreground hover:bg-primary/90"
            data-ocid="compare.submit_button"
          >
            <GitCompare className="w-4 h-4 mr-2" />
            {isComparing ? "Comparing…" : "Compare"}
          </Button>
        </div>
      </motion.div>

      {/* Results */}
      {!comparing && (
        <motion.div
          className="flex flex-col items-center justify-center py-16 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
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
      )}

      {isComparing && <PageLoader />}

      {comparison && !isComparing && (
        <ComparisonResults comparison={comparison} />
      )}
    </div>
  );
}

// ─── Comparison Results ───────────────────────────────────────────────────────
function ComparisonResults({
  comparison,
}: { comparison: NonNullable<ReturnType<typeof useCompareMovies>["data"]> }) {
  const { movie1, movie2 } = comparison;

  // Compute winner logic client-side from backend fields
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
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      data-ocid="compare.results.panel"
    >
      {/* Winner banners */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <MovieSummaryCard
          movie={movie1}
          side="A"
          isWinnerIndia={winner_india_net === "A"}
          isWinnerWorldwide={winner_worldwide === "A"}
        />
        <MovieSummaryCard
          movie={movie2}
          side="B"
          isWinnerIndia={winner_india_net === "B"}
          isWinnerWorldwide={winner_worldwide === "B"}
        />
      </div>

      {/* Stats comparison table */}
      <div
        className="rounded-xl border border-border bg-card p-5 mb-6"
        data-ocid="compare.stats.table"
      >
        <h3 className="font-display font-semibold text-foreground mb-4">
          Head-to-Head Metrics
        </h3>
        <div className="space-y-3">
          {[
            {
              label: "India Nett",
              a: formatINR(movie1.india_net),
              b: formatINR(movie2.india_net),
              winner: winner_india_net,
            },
            {
              label: "India Gross",
              a: formatINR(movie1.india_gross),
              b: formatINR(movie2.india_gross),
              winner:
                (movie1.india_gross ?? 0n) >= (movie2.india_gross ?? 0n)
                  ? ("A" as const)
                  : ("B" as const),
            },
            {
              label: "Overseas",
              a: formatUSD(movie1.overseas_gross),
              b: formatUSD(movie2.overseas_gross),
              winner: winner_worldwide,
            },
            {
              label: "Worldwide",
              a: formatUSD(movie1.worldwide_gross),
              b: formatUSD(movie2.worldwide_gross),
              winner: winner_worldwide,
            },
            {
              label: "IMDb",
              a: movie1.imdb_rating?.toFixed(1) ?? "—",
              b: movie2.imdb_rating?.toFixed(1) ?? "—",
              winner:
                (movie1.imdb_rating ?? 0) >= (movie2.imdb_rating ?? 0)
                  ? ("A" as const)
                  : ("B" as const),
            },
          ].map((row, i) => (
            <div
              key={row.label}
              className="grid grid-cols-[1fr_auto_1fr] items-center gap-3"
              data-ocid={`compare.stat.${i + 1}`}
            >
              <div
                className={`text-right ${row.winner === "A" ? "text-[oklch(var(--india-nett))] font-bold" : "text-muted-foreground"}`}
              >
                <span className="font-body text-sm">{row.a}</span>
                {row.winner === "A" && (
                  <Trophy className="w-3.5 h-3.5 inline ml-1.5 text-amber-400" />
                )}
              </div>
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider text-center w-24 truncate">
                {row.label}
              </span>
              <div
                className={`text-left ${row.winner === "B" ? "text-[oklch(var(--overseas-usd))] font-bold" : "text-muted-foreground"}`}
              >
                {row.winner === "B" && (
                  <Trophy className="w-3.5 h-3.5 inline mr-1.5 text-amber-400" />
                )}
                <span className="font-body text-sm">{row.b}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                fill="oklch(var(--india-nett))"
                radius={[3, 3, 0, 0]}
                maxBarSize={40}
              />
              <Bar
                dataKey={movie2.title}
                fill="oklch(var(--overseas-usd))"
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
                stroke="oklch(var(--india-nett))"
                fill="oklch(var(--india-nett))"
                fillOpacity={0.2}
              />
              <Radar
                name={movie2.title}
                dataKey="B"
                stroke="oklch(var(--overseas-usd))"
                fill="oklch(var(--overseas-usd))"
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
      </div>
    </motion.div>
  );
}

// ─── Movie Summary Card (Comparison) ─────────────────────────────────────────
function MovieSummaryCard({
  movie,
  side,
  isWinnerIndia,
  isWinnerWorldwide,
}: {
  movie: Movie;
  side: "A" | "B";
  isWinnerIndia: boolean;
  isWinnerWorldwide: boolean;
}) {
  const isAside = side === "A";
  return (
    <div
      className={`rounded-xl border p-4 ${isAside ? "border-[oklch(var(--india-nett)/0.4)] bg-[oklch(var(--india-nett)/0.05)]" : "border-[oklch(var(--overseas-usd)/0.4)] bg-[oklch(var(--overseas-usd)/0.05)]"}`}
      data-ocid={`compare.movie_${side.toLowerCase()}.card`}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold font-display border"
          style={{
            background: isAside
              ? "oklch(var(--india-nett)/0.2)"
              : "oklch(var(--overseas-usd)/0.2)",
            borderColor: isAside
              ? "oklch(var(--india-nett)/0.4)"
              : "oklch(var(--overseas-usd)/0.4)",
            color: isAside
              ? "oklch(var(--india-nett))"
              : "oklch(var(--overseas-usd))",
          }}
        >
          {side}
        </div>
        {movie.verdict && <VerdictBadge verdict={movie.verdict} size="sm" />}
      </div>

      <h3 className="font-display font-bold text-foreground text-base leading-tight mb-1 line-clamp-2">
        {movie.title}
      </h3>
      <p className="text-xs text-muted-foreground mb-3">
        {movie.primary_language} · {movie.release_year}
      </p>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            India Nett{" "}
            {isWinnerIndia && <Trophy className="w-3 h-3 text-amber-400" />}
          </span>
          <span
            className={`font-bold text-sm font-display ${isAside ? "text-[oklch(var(--india-nett))]" : "text-[oklch(var(--overseas-usd))]"}`}
          >
            {formatINR(movie.india_net)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            Worldwide{" "}
            {isWinnerWorldwide && <Trophy className="w-3 h-3 text-amber-400" />}
          </span>
          <span className="font-semibold text-sm text-foreground">
            {formatUSD(movie.worldwide_gross)}
          </span>
        </div>
        {movie.imdb_rating && (
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">IMDb</span>
            <span className="font-semibold text-sm text-foreground">
              {movie.imdb_rating.toFixed(1)}
            </span>
          </div>
        )}
      </div>

      {movie.lead_cast.length > 0 && (
        <div className="mt-3 flex items-center gap-1">
          <Film className="w-3.5 h-3.5 text-muted-foreground/60 flex-shrink-0" />
          <p className="text-xs text-muted-foreground truncate">
            {movie.lead_cast[0]}
          </p>
          {movie.lead_cast.length > 1 && (
            <span className="text-xs text-muted-foreground/50">
              +{movie.lead_cast.length - 1}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default MovieComparison;
