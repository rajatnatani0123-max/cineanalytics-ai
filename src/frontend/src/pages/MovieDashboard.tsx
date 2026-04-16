import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Link } from "@tanstack/react-router";
import { Film, Search, SlidersHorizontal } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { PageLoader } from "../components/LoadingSpinner";
import { VerdictBadge } from "../components/VerdictBadge";
import { useListMovies } from "../hooks/useMovies";
import type { Movie, Verdict } from "../types";
import { formatINR, formatReleaseDate, formatUSD } from "../utils/formatters";

const VERDICT_ORDER: Verdict[] = [
  "BLOCKBUSTER",
  "HIT",
  "AVERAGE",
  "BELOW_AVERAGE",
  "FLOP",
  "DISASTER",
];

type SortKey = "india_net" | "worldwide_gross" | "release_date" | "title";

export function MovieDashboard() {
  const { data: movies = [], isLoading } = useListMovies();
  const [search, setSearch] = useState("");
  const [verdictFilter, setVerdictFilter] = useState<Verdict | "ALL">("ALL");
  const [sortBy, setSortBy] = useState<SortKey>("india_net");

  const filtered = useMemo(() => {
    let list = [...movies];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.primary_language.toLowerCase().includes(q) ||
          m.director?.toLowerCase().includes(q),
      );
    }
    if (verdictFilter !== "ALL") {
      list = list.filter((m) => m.verdict === verdictFilter);
    }
    list.sort((a, b) => {
      if (sortBy === "india_net")
        return Number((b.india_net ?? 0n) - (a.india_net ?? 0n));
      if (sortBy === "worldwide_gross")
        return Number((b.worldwide_gross ?? 0n) - (a.worldwide_gross ?? 0n));
      if (sortBy === "release_date")
        return (b.release_date ?? "").localeCompare(a.release_date ?? "");
      return a.title.localeCompare(b.title);
    });
    return list;
  }, [movies, search, verdictFilter, sortBy]);

  if (isLoading) return <PageLoader />;

  return (
    <div
      className="container max-w-7xl mx-auto px-4 sm:px-6 py-8"
      data-ocid="dashboard.page"
    >
      {/* Page header */}
      <div className="mb-8">
        <motion.h1
          className="font-display text-3xl font-bold text-foreground mb-1"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          Box Office Analytics
        </motion.h1>
        <p className="text-muted-foreground text-sm">
          Real-time performance tracking · {movies.length} films
        </p>
      </div>

      {/* Filters bar */}
      <motion.div
        className="flex flex-col sm:flex-row gap-3 mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.4 }}
      >
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Search films, director, language…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-card border-border"
            data-ocid="dashboard.search_input"
          />
        </div>
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
          <Select
            value={verdictFilter}
            onValueChange={(v) => setVerdictFilter(v as Verdict | "ALL")}
          >
            <SelectTrigger
              className="w-40 bg-card border-border"
              data-ocid="dashboard.verdict.select"
            >
              <SelectValue placeholder="Verdict" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Verdicts</SelectItem>
              {VERDICT_ORDER.map((v) => (
                <SelectItem key={v} value={v}>
                  {v.replace("_", " ")}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortKey)}>
            <SelectTrigger
              className="w-40 bg-card border-border"
              data-ocid="dashboard.sort.select"
            >
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="india_net">India Nett</SelectItem>
              <SelectItem value="worldwide_gross">Worldwide</SelectItem>
              <SelectItem value="release_date">Release Date</SelectItem>
              <SelectItem value="title">Title</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </motion.div>

      {/* Movie grid */}
      {filtered.length === 0 ? (
        <EmptyState hasSearch={!!search} />
      ) : (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          data-ocid="movies.list"
        >
          {filtered.map((movie, idx) => (
            <MovieCard
              key={movie.movie_id.toString()}
              movie={movie}
              index={idx}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Movie Card ───────────────────────────────────────────────────────────────
function MovieCard({ movie, index }: { movie: Movie; index: number }) {
  const indiaNetCr = Number(movie.india_net ?? 0n) / 1_00_00_000;
  const collectionsPoints = Array.from({ length: 8 }, (_, i) =>
    Math.max(5, indiaNetCr * (1 - i * 0.1) * (0.8 + Math.random() * 0.4)),
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.35 }}
      data-ocid={`movies.item.${index + 1}`}
    >
      <Link
        to="/movies/$id"
        params={{ id: movie.movie_id.toString() }}
        className="block group"
        data-ocid={`movies.card.${index + 1}.link`}
      >
        <div className="relative rounded-xl border border-border bg-card overflow-hidden transition-smooth hover:border-primary/40 hover:shadow-cinematic">
          {/* Verdict badge */}
          {movie.verdict && (
            <div className="absolute top-3 right-3 z-10">
              <VerdictBadge verdict={movie.verdict} size="sm" />
            </div>
          )}

          <div className="p-4">
            {/* Film poster placeholder + title */}
            <div className="flex gap-3 mb-4">
              <div className="w-14 h-20 rounded-md bg-muted/40 border border-border flex-shrink-0 flex items-center justify-center overflow-hidden">
                <Film className="w-5 h-5 text-muted-foreground/40" />
              </div>
              <div className="flex-1 min-w-0 pt-1">
                <h3 className="font-display font-bold text-base text-foreground leading-tight line-clamp-2 group-hover:text-primary transition-colors duration-200">
                  {movie.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {movie.primary_language} ·{" "}
                  {formatReleaseDate(movie.release_date)}
                </p>
                {movie.director && (
                  <p className="text-xs text-muted-foreground/70 mt-0.5 truncate">
                    Dir. {movie.director}
                  </p>
                )}
              </div>
            </div>

            {/* Metrics */}
            <div className="space-y-2">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-muted-foreground uppercase tracking-wider">
                  India nett
                </span>
                <span className="font-display font-bold text-lg text-[oklch(var(--india-nett))]">
                  {formatINR(movie.india_net)}
                </span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-muted-foreground uppercase tracking-wider">
                  Overseas/WW
                </span>
                <span className="font-body font-semibold text-sm text-[oklch(var(--overseas-usd))]">
                  {formatUSD(movie.worldwide_gross)}
                </span>
              </div>
            </div>

            {/* Sparkline */}
            <div className="mt-4 h-10 overflow-hidden">
              <MiniSparkline
                points={collectionsPoints}
                variant={
                  movie.verdict === "BLOCKBUSTER" || movie.verdict === "HIT"
                    ? "india"
                    : "overseas"
                }
              />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// ─── Mini Sparkline (SVG) ─────────────────────────────────────────────────────
function MiniSparkline({
  points,
  variant,
}: { points: number[]; variant: "india" | "overseas" }) {
  const w = 280;
  const h = 40;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;

  const coords = points.map((p, i) => ({
    x: (i / (points.length - 1)) * w,
    y: h - ((p - min) / range) * (h - 4) - 2,
  }));

  const pathD = coords
    .map((c, i) => (i === 0 ? `M${c.x},${c.y}` : `L${c.x},${c.y}`))
    .join(" ");

  const strokeColor =
    variant === "india"
      ? "oklch(var(--india-nett))"
      : "oklch(var(--overseas-usd))";

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="w-full h-full"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <title>Collection trend sparkline</title>
      <path
        d={pathD}
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────
function EmptyState({ hasSearch }: { hasSearch: boolean }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-20 gap-4"
      data-ocid="movies.empty_state"
    >
      <div className="w-16 h-16 rounded-full bg-muted/40 border border-border flex items-center justify-center">
        <Film className="w-8 h-8 text-muted-foreground/40" />
      </div>
      <div className="text-center">
        <h3 className="font-display font-semibold text-foreground mb-1">
          {hasSearch ? "No films match your search" : "No films yet"}
        </h3>
        <p className="text-sm text-muted-foreground">
          {hasSearch
            ? "Try adjusting your filters or search terms"
            : "Films will appear here once data is ingested"}
        </p>
      </div>
    </div>
  );
}

export default MovieDashboard;
