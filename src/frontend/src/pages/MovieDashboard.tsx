import { Input } from "@/components/ui/input";
import { Link } from "@tanstack/react-router";
import { Film, Search, Swords, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useRef, useState } from "react";
import { VerdictBadge } from "../components/VerdictBadge";
import { useListMovies } from "../hooks/useMovies";
import type { Movie, Verdict } from "../types";
import { formatINR, formatReleaseDate, formatUSD } from "../utils/formatters";

type SortKey = "india_net" | "worldwide_gross" | "release_date" | "title";

const SORT_BUTTONS: { label: string; key: SortKey }[] = [
  { label: "India Net", key: "india_net" },
  { label: "Worldwide", key: "worldwide_gross" },
  { label: "Date", key: "release_date" },
  { label: "Title", key: "title" },
];

const VERDICT_ORDER: Verdict[] = [
  "BLOCKBUSTER",
  "HIT",
  "AVERAGE",
  "BELOW_AVERAGE",
  "FLOP",
  "DISASTER",
];

export function MovieDashboard() {
  const { data: movies = [], isLoading } = useListMovies();
  const [search, setSearch] = useState("");
  const [verdictFilter, setVerdictFilter] = useState<Verdict | "ALL">("ALL");
  const [sortBy, setSortBy] = useState<SortKey>("india_net");
  const heroRef = useRef<HTMLDivElement>(null);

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

  return (
    <div className="min-h-screen" data-ocid="dashboard.page">
      {/* ── Cinematic Hero Banner ───────────────────────────────────────────── */}
      <div
        ref={heroRef}
        className="relative overflow-hidden bg-card border-b border-border"
      >
        {/* Animated grain texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
          }}
        />
        {/* Radial glow left */}
        <div className="absolute -left-32 top-0 w-96 h-full rounded-full bg-[oklch(var(--primary)/0.08)] blur-3xl pointer-events-none" />
        {/* Radial glow right */}
        <div className="absolute -right-32 bottom-0 w-80 h-full rounded-full bg-[oklch(var(--secondary)/0.06)] blur-3xl pointer-events-none" />

        <div className="relative container max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-2 mb-4">
              <span className="h-px w-8 bg-[oklch(var(--primary)/0.6)]" />
              <span className="text-[11px] uppercase tracking-[0.2em] text-[oklch(var(--primary)/0.8)] font-semibold">
                Real-time Box Office
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-[1.05] mb-4">
              CineAnalytics{" "}
              <span className="text-[oklch(var(--primary))]">AI</span>
            </h1>

            <p className="text-muted-foreground text-base sm:text-lg max-w-md leading-relaxed mb-8">
              Box office intelligence,{" "}
              <span className="text-foreground/70 italic font-display">
                frame by frame
              </span>
            </p>

            {/* Clash Mode CTA */}
            <Link to="/clash" data-ocid="dashboard.clash_mode.link">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-[oklch(var(--primary)/0.12)] border border-[oklch(var(--primary)/0.3)] text-[oklch(var(--primary))] text-sm font-semibold transition-cinematic hover:bg-[oklch(var(--primary)/0.2)] hover:border-[oklch(var(--primary)/0.5)]"
              >
                <Swords className="w-4 h-4" />
                Enter Clash Mode
                <span className="text-[10px] opacity-60 font-normal">
                  Films collide →
                </span>
              </motion.div>
            </Link>
          </motion.div>

          {/* Stats ticker */}
          <motion.div
            className="flex items-center gap-6 mt-10 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[oklch(var(--chart-1))] animate-pulse" />
              <span className="text-foreground font-semibold">
                {movies.length}
              </span>
              <span className="text-muted-foreground">films tracked</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-3.5 h-3.5 text-[oklch(var(--india-nett))]" />
              <span className="text-muted-foreground">Live analytics</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Controls Bar ────────────────────────────────────────────────────── */}
      <div className="sticky top-0 z-20 bg-background/95 backdrop-blur-md border-b border-border/50">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <motion.div
            className="flex flex-col sm:flex-row items-start sm:items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            {/* Search */}
            <div className="relative flex-1 min-w-0 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <Input
                placeholder="Search films, director…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 h-9 bg-card border-border/60 focus:border-[oklch(var(--primary)/0.5)] transition-smooth"
                data-ocid="dashboard.search_input"
              />
            </div>

            {/* Sort buttons */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[11px] text-muted-foreground mr-1 uppercase tracking-wider">
                Sort:
              </span>
              {SORT_BUTTONS.map((btn) => (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => setSortBy(btn.key)}
                  data-ocid={`dashboard.sort.${btn.key}.toggle`}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-smooth ${
                    sortBy === btn.key
                      ? "bg-[oklch(var(--primary))] text-[oklch(var(--primary-foreground))]"
                      : "bg-card text-muted-foreground border border-border/60 hover:border-[oklch(var(--primary)/0.4)] hover:text-foreground"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            {/* Verdict filter pills */}
            <div className="flex items-center gap-1 flex-wrap">
              <button
                type="button"
                onClick={() => setVerdictFilter("ALL")}
                data-ocid="dashboard.verdict.all.toggle"
                className={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider transition-smooth ${
                  verdictFilter === "ALL"
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                All
              </button>
              {VERDICT_ORDER.map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setVerdictFilter(v)}
                  data-ocid={`dashboard.verdict.${v.toLowerCase()}.toggle`}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider transition-smooth ${
                    verdictFilter === v
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {v === "BELOW_AVERAGE" ? "BLW AVG" : v}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Movie Grid ──────────────────────────────────────────────────────── */}
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Count badge */}
        <motion.p
          className="text-xs text-muted-foreground mb-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <span className="font-semibold text-foreground">
            {filtered.length}
          </span>{" "}
          {filtered.length === 1 ? "film" : "films"}
          {verdictFilter !== "ALL" && (
            <span className="ml-1 text-[oklch(var(--primary)/0.8)]">
              · {verdictFilter.replace(/_/g, " ")}
            </span>
          )}
        </motion.p>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"].map((sk) => (
              <div
                key={sk}
                className="rounded-xl border border-border bg-card h-52 animate-pulse"
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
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
    </div>
  );
}

// ─── Movie Card ───────────────────────────────────────────────────────────────
function MovieCard({ movie, index }: { movie: Movie; index: number }) {
  const indiaNetCr = Number(movie.india_net ?? 0n) / 1_00_00_000;
  const pts = Array.from({ length: 10 }, (_, i) =>
    Math.max(
      2,
      indiaNetCr *
        (1 - i * 0.09) *
        (0.75 + (((i * 7 + index * 3) % 5) / 5) * 0.5),
    ),
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.055,
        duration: 0.45,
        ease: [0.34, 1.1, 0.64, 1],
      }}
      data-ocid={`movies.item.${index + 1}`}
    >
      <Link
        to="/movies/$id"
        params={{ id: movie.movie_id.toString() }}
        className="block group"
        data-ocid={`movies.card.${index + 1}.link`}
      >
        <div className="relative rounded-xl border border-border/60 bg-card overflow-hidden transition-cinematic hover:border-[oklch(var(--primary)/0.45)] hover:shadow-[0_8px_32px_oklch(var(--primary)/0.08)] hover:scale-[1.015]">
          {/* Verdict badge */}
          {movie.verdict && (
            <div className="absolute top-3 right-3 z-10">
              <VerdictBadge verdict={movie.verdict} size="sm" />
            </div>
          )}

          {/* Gradient tint top */}
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[oklch(var(--primary)/0.03)] to-transparent pointer-events-none" />

          <div className="p-5">
            {/* Header row: icon + title */}
            <div className="flex gap-3 mb-5">
              <div className="w-12 h-16 rounded-lg bg-muted/60 border border-border/50 flex-shrink-0 flex items-center justify-center overflow-hidden">
                <Film className="w-5 h-5 text-muted-foreground/30" />
              </div>
              <div className="flex-1 min-w-0 pt-0.5">
                <h3 className="font-display font-bold text-sm sm:text-base text-foreground leading-snug line-clamp-2 group-hover:text-[oklch(var(--primary))] transition-colors duration-300">
                  {movie.title}
                </h3>
                <p className="text-[11px] text-muted-foreground mt-1">
                  {movie.primary_language} ·{" "}
                  {formatReleaseDate(movie.release_date)}
                </p>
                {movie.director && (
                  <p className="text-[11px] text-muted-foreground/60 mt-0.5 truncate">
                    {movie.director}
                  </p>
                )}
              </div>
            </div>

            {/* Metrics */}
            <div className="space-y-2.5 mb-4">
              <div className="flex items-baseline justify-between">
                <span className="text-[10px] text-muted-foreground uppercase tracking-[0.1em]">
                  India Nett
                </span>
                <span className="font-display font-bold text-xl text-[oklch(var(--india-nett))]">
                  {formatINR(movie.india_net)}
                </span>
              </div>
              <div className="h-px bg-border/40" />
              <div className="flex items-baseline justify-between">
                <span className="text-[10px] text-muted-foreground uppercase tracking-[0.1em]">
                  Worldwide
                </span>
                <span className="font-body font-semibold text-sm text-[oklch(var(--overseas-usd))]">
                  {formatUSD(movie.worldwide_gross)}
                </span>
              </div>
            </div>

            {/* Sparkline */}
            <div className="h-8 overflow-hidden rounded opacity-70 group-hover:opacity-100 transition-opacity duration-300">
              <MiniSparkline
                points={pts}
                variant={
                  movie.verdict === "BLOCKBUSTER" || movie.verdict === "HIT"
                    ? "india"
                    : "overseas"
                }
              />
            </div>
          </div>

          {/* Bottom hover bar */}
          <div className="h-0.5 w-0 group-hover:w-full bg-[oklch(var(--primary)/0.5)] transition-all duration-500 ease-out" />
        </div>
      </Link>
    </motion.div>
  );
}

// ─── Mini Sparkline ───────────────────────────────────────────────────────────
function MiniSparkline({
  points,
  variant,
}: { points: number[]; variant: "india" | "overseas" }) {
  const W = 300;
  const H = 32;
  const max = Math.max(...points, 1);
  const min = Math.min(...points);
  const range = max - min || 1;

  const coords = points.map((p, i) => ({
    x: (i / (points.length - 1)) * W,
    y: H - ((p - min) / range) * (H - 4) - 2,
  }));

  const pathD = coords
    .map((c, i) => (i === 0 ? `M${c.x},${c.y}` : `L${c.x},${c.y}`))
    .join(" ");

  const areaD = `${pathD} L${W},${H} L0,${H} Z`;

  const strokeColor =
    variant === "india"
      ? "oklch(var(--india-nett))"
      : "oklch(var(--overseas-usd))";

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-full"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <title>Collection trend</title>
      <defs>
        <linearGradient id={`sg-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={strokeColor} stopOpacity="0.25" />
          <stop offset="100%" stopColor={strokeColor} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#sg-${variant})`} />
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
    <motion.div
      className="flex flex-col items-center justify-center py-24 gap-5"
      data-ocid="movies.empty_state"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="w-16 h-16 rounded-2xl bg-muted/40 border border-border flex items-center justify-center">
        <Film className="w-8 h-8 text-muted-foreground/30" />
      </div>
      <div className="text-center max-w-xs">
        <h3 className="font-display font-semibold text-foreground mb-2">
          {hasSearch ? "No films match your search" : "No films yet"}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {hasSearch
            ? "Try adjusting your filters or search terms"
            : "Films will appear here once data is ingested"}
        </p>
      </div>
    </motion.div>
  );
}

export default MovieDashboard;
