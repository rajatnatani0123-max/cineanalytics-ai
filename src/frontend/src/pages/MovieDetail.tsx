import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Clapperboard, Globe, Star } from "lucide-react";
import { motion } from "motion/react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { MetricCard } from "../components/MetricCard";
import { VerdictBadge } from "../components/VerdictBadge";
import {
  SAMPLE_MOVIES,
  useGetCollections,
  useGetLanguageBreakdown,
  useGetMovie,
} from "../hooks/useMovies";
import {
  formatINR,
  formatReleaseDate,
  formatUSD,
  toCrores,
  toMillions,
} from "../utils/formatters";

export function MovieDetail() {
  const { id } = useParams({ from: "/movies/$id" });
  const movieId = BigInt(id);
  const { data: movie, isLoading } = useGetMovie(movieId);
  const { data: collections = [] } = useGetCollections(movieId);
  const { data: languageBreakdown = [] } = useGetLanguageBreakdown(movieId);

  const displayMovie =
    movie ?? SAMPLE_MOVIES.find((m) => m.movie_id === movieId);

  const chartData =
    collections.length > 0
      ? collections.map((c) => ({
          day: `Day ${c.day_number}`,
          india: Math.round(toCrores(c.india_net_daily) * 100) / 100,
          overseas: Math.round(toMillions(c.overseas_daily_usd) * 100) / 100,
        }))
      : Array.from({ length: 10 }, (_, i) => {
          const base = toCrores(displayMovie?.india_net ?? 0n) / 10;
          return {
            day: `Day ${i + 1}`,
            india: Math.round(base * Math.max(0.3, 1 - i * 0.09) * 10) / 10,
            overseas:
              Math.round(base * 0.4 * Math.max(0.3, 1 - i * 0.09) * 10) / 10,
          };
        });

  if (isLoading) {
    return (
      <div className="min-h-screen" data-ocid="movie_detail.loading_state">
        <div className="h-64 bg-card border-b border-border animate-pulse" />
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {["a", "b", "c", "d"].map((k) => (
              <div
                key={k}
                className="h-24 rounded-lg bg-card border border-border animate-pulse"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!displayMovie) {
    return (
      <div
        className="container max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center"
        data-ocid="movie_detail.error_state"
      >
        <Clapperboard className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
        <h2 className="font-display text-xl font-semibold text-foreground mb-2">
          Film not found
        </h2>
        <Link
          to="/"
          className="text-[oklch(var(--primary))] hover:underline text-sm"
        >
          ← Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen" data-ocid="movie_detail.page">
      {/* ── Cinematic Hero ─────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-card border-b border-border">
        {/* Deep gradient backdrop */}
        <div className="absolute inset-0 bg-gradient-to-br from-[oklch(var(--primary)/0.06)] via-transparent to-[oklch(var(--secondary)/0.04)] pointer-events-none" />
        {/* Decorative film strip lines */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[oklch(var(--primary)/0.2)] to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[oklch(var(--secondary)/0.15)] to-transparent" />

        <div className="relative container max-w-7xl mx-auto px-4 sm:px-6 py-6">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
              data-ocid="movie_detail.back.link"
            >
              <ArrowLeft className="w-4 h-4" />
              Dashboard
            </Link>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-6 sm:gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            data-ocid="movie_detail.hero.card"
          >
            {/* Poster */}
            <div className="w-28 h-40 sm:w-40 sm:h-56 rounded-2xl bg-muted/50 border border-border/60 flex-shrink-0 flex items-center justify-center shadow-xl">
              <Clapperboard className="w-10 h-10 text-muted-foreground/20" />
            </div>

            <div className="flex-1 min-w-0 flex flex-col justify-center">
              {/* Badges row */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <VerdictBadge verdict={displayMovie.verdict} size="lg" />
                {displayMovie.release_format && (
                  <Badge
                    variant="outline"
                    className="text-xs border-border/60 text-muted-foreground"
                  >
                    {displayMovie.release_format}
                  </Badge>
                )}
                {displayMovie.is_holiday_release &&
                  displayMovie.holiday_name && (
                    <Badge
                      variant="outline"
                      className="text-xs border-[oklch(var(--primary)/0.4)] text-[oklch(var(--primary)/0.8)]"
                    >
                      {displayMovie.holiday_name}
                    </Badge>
                  )}
              </div>

              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight mb-3">
                {displayMovie.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                {displayMovie.release_date && (
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatReleaseDate(displayMovie.release_date)}
                  </span>
                )}
                <span className="flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5" />
                  {displayMovie.primary_language}
                </span>
                {displayMovie.imdb_rating && (
                  <span className="flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {displayMovie.imdb_rating.toFixed(1)} IMDb
                  </span>
                )}
              </div>

              {displayMovie.director && (
                <p className="text-sm text-muted-foreground mb-3">
                  <span className="text-foreground/60 font-medium">Dir. </span>
                  {displayMovie.director}
                </p>
              )}

              {displayMovie.lead_cast.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {displayMovie.lead_cast.slice(0, 5).map((actor) => (
                    <Badge
                      key={actor}
                      variant="secondary"
                      className="text-xs bg-muted/50 text-muted-foreground border-0"
                    >
                      {actor}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Body ───────────────────────────────────────────────────────────── */}
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Metrics Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.45 }}
        >
          <MetricCard
            label="India Nett"
            value={formatINR(displayMovie.india_net)}
            subValue={
              displayMovie.opening_screens_india
                ? `${displayMovie.opening_screens_india.toLocaleString()} screens`
                : undefined
            }
            variant="india"
            data-ocid="movie_detail.india_net.card"
          />
          <MetricCard
            label="India Gross"
            value={formatINR(displayMovie.india_gross)}
            variant="india"
            data-ocid="movie_detail.india_gross.card"
          />
          <MetricCard
            label="Overseas"
            value={formatUSD(displayMovie.overseas_gross)}
            variant="overseas"
            data-ocid="movie_detail.overseas.card"
          />
          <MetricCard
            label="Worldwide"
            value={formatUSD(displayMovie.worldwide_gross)}
            subValue={
              displayMovie.budget_inr
                ? `Budget: ${formatINR(displayMovie.budget_inr)}`
                : undefined
            }
            variant="overseas"
            data-ocid="movie_detail.worldwide.card"
          />
        </motion.div>

        {/* Scores row */}
        {(displayMovie.imdb_rating ||
          displayMovie.audience_score ||
          displayMovie.critic_score) && (
          <motion.div
            className="grid grid-cols-3 gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            {displayMovie.imdb_rating && (
              <MetricCard
                label="IMDb Rating"
                value={`${displayMovie.imdb_rating.toFixed(1)}/10`}
                data-ocid="movie_detail.imdb.card"
              />
            )}
            {displayMovie.audience_score && (
              <MetricCard
                label="Audience Score"
                value={`${displayMovie.audience_score}%`}
                data-ocid="movie_detail.audience.card"
              />
            )}
            {displayMovie.critic_score && (
              <MetricCard
                label="Critic Score"
                value={`${displayMovie.critic_score}%`}
                data-ocid="movie_detail.critic.card"
              />
            )}
          </motion.div>
        )}

        {/* Tabs: Collections / Languages */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          <Tabs defaultValue="collections" data-ocid="movie_detail.tabs">
            <TabsList className="bg-card border border-border mb-4">
              <TabsTrigger
                value="collections"
                data-ocid="movie_detail.collections.tab"
              >
                Day-wise Collections
              </TabsTrigger>
              <TabsTrigger
                value="languages"
                data-ocid="movie_detail.languages.tab"
              >
                Language Breakdown
              </TabsTrigger>
            </TabsList>

            {/* Collections chart */}
            <TabsContent value="collections">
              <div
                className="rounded-2xl border border-border bg-card p-5 sm:p-7"
                data-ocid="movie_detail.collections.panel"
              >
                <h3 className="font-display font-semibold text-foreground mb-5 text-lg">
                  Daily Box Office Performance
                </h3>
                <div className="animate-chart-draw-on-load">
                  <ResponsiveContainer width="100%" height={260}>
                    <AreaChart
                      data={chartData}
                      margin={{ top: 4, right: 8, bottom: 0, left: 0 }}
                    >
                      <defs>
                        <linearGradient
                          id="colorIndia"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="oklch(var(--india-nett))"
                            stopOpacity={0.35}
                          />
                          <stop
                            offset="95%"
                            stopColor="oklch(var(--india-nett))"
                            stopOpacity={0}
                          />
                        </linearGradient>
                        <linearGradient
                          id="colorOverseas"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="oklch(var(--overseas-usd))"
                            stopOpacity={0.3}
                          />
                          <stop
                            offset="95%"
                            stopColor="oklch(var(--overseas-usd))"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="oklch(var(--border))"
                      />
                      <XAxis
                        dataKey="day"
                        tick={{
                          fill: "oklch(var(--muted-foreground))",
                          fontSize: 11,
                        }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{
                          fill: "oklch(var(--muted-foreground))",
                          fontSize: 11,
                        }}
                        axisLine={false}
                        tickLine={false}
                        width={40}
                      />
                      <Tooltip
                        contentStyle={{
                          background: "oklch(var(--card))",
                          border: "1px solid oklch(var(--border))",
                          borderRadius: 10,
                          fontSize: 12,
                        }}
                        labelStyle={{
                          color: "oklch(var(--foreground))",
                          fontWeight: 600,
                        }}
                        formatter={(val: number, name: string) => [
                          name === "india" ? `₹${val}Cr` : `$${val}M`,
                          name === "india" ? "India Nett" : "Overseas",
                        ]}
                      />
                      <Area
                        type="monotone"
                        dataKey="india"
                        stroke="oklch(var(--india-nett))"
                        strokeWidth={2.5}
                        fill="url(#colorIndia)"
                      />
                      <Area
                        type="monotone"
                        dataKey="overseas"
                        stroke="oklch(var(--overseas-usd))"
                        strokeWidth={2}
                        fill="url(#colorOverseas)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex items-center gap-5 mt-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <span className="w-4 h-0.5 rounded-full bg-[oklch(var(--india-nett))] inline-block" />
                    India Nett (₹Cr)
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-4 h-0.5 rounded-full bg-[oklch(var(--overseas-usd))] inline-block" />
                    Overseas ($M)
                  </span>
                </div>
              </div>
            </TabsContent>

            {/* Language breakdown */}
            <TabsContent value="languages">
              <div
                className="rounded-2xl border border-border bg-card p-5 sm:p-7"
                data-ocid="movie_detail.languages.panel"
              >
                <h3 className="font-display font-semibold text-foreground mb-5 text-lg">
                  Revenue by Language Version
                </h3>
                {languageBreakdown.length === 0 ? (
                  <p className="text-sm text-muted-foreground py-10 text-center">
                    No language data available
                  </p>
                ) : (
                  <div className="space-y-3">
                    {languageBreakdown.map((lb, i) => {
                      const total = languageBreakdown.reduce(
                        (sum, l) => sum + Number(l.india_net ?? 0n),
                        0,
                      );
                      const pct =
                        total > 0
                          ? (Number(lb.india_net ?? 0n) / total) * 100
                          : 0;
                      return (
                        <motion.div
                          key={lb.id.toString()}
                          className="rounded-xl border border-border bg-muted/20 p-4"
                          data-ocid={`languages.item.${i + 1}`}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.08, duration: 0.4 }}
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <span className="font-display font-semibold text-foreground">
                                {lb.language}
                              </span>
                              <Badge
                                variant="outline"
                                className="text-[10px] px-1.5 py-0 border-border/60 text-muted-foreground"
                              >
                                {lb.version_type}
                              </Badge>
                            </div>
                            <span className="font-display font-bold text-[oklch(var(--india-nett))] text-sm">
                              {formatINR(lb.india_net)}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="flex-1 h-2 rounded-full bg-muted/50 overflow-hidden">
                              <motion.div
                                className="h-full rounded-full bg-[oklch(var(--india-nett))]"
                                initial={{ width: 0 }}
                                animate={{ width: `${pct}%` }}
                                transition={{
                                  delay: i * 0.08 + 0.3,
                                  duration: 0.8,
                                  ease: "easeOut",
                                }}
                              />
                            </div>
                            <span className="text-xs text-muted-foreground w-10 text-right shrink-0">
                              {pct.toFixed(0)}%
                            </span>
                          </div>
                          <div className="flex items-center gap-4 mt-2.5 text-[11px] text-muted-foreground">
                            {lb.screen_share_pct && (
                              <span>{lb.screen_share_pct}% screens</span>
                            )}
                            {lb.occupancy_pct && (
                              <span>{lb.occupancy_pct}% occupancy</span>
                            )}
                            {lb.opening_day_net && (
                              <span>OD: {formatINR(lb.opening_day_net)}</span>
                            )}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}

export default MovieDetail;
