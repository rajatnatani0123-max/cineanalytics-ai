import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Calendar,
  Clapperboard,
  Film,
  Globe,
  Star,
} from "lucide-react";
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
import { PageLoader } from "../components/LoadingSpinner";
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

  // Fallback to sample data
  const displayMovie =
    movie ?? SAMPLE_MOVIES.find((m) => m.movie_id === movieId);

  if (isLoading) return <PageLoader />;

  if (!displayMovie) {
    return (
      <div
        className="container max-w-7xl mx-auto px-4 sm:px-6 py-12 text-center"
        data-ocid="movie_detail.error_state"
      >
        <Film className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
        <h2 className="font-display text-xl font-semibold text-foreground mb-2">
          Film not found
        </h2>
        <Link to="/" className="text-primary hover:underline text-sm">
          ← Back to Dashboard
        </Link>
      </div>
    );
  }

  // Chart data
  const chartData =
    collections.length > 0
      ? collections.map((c) => ({
          day: `Day ${c.day_number}`,
          india: Math.round(toCrores(c.india_net_daily) * 100) / 100,
          overseas: Math.round(toMillions(c.overseas_daily_usd) * 100) / 100,
        }))
      : Array.from({ length: 10 }, (_, i) => {
          const base = toCrores(displayMovie.india_net ?? 0n) / 10;
          return {
            day: `Day ${i + 1}`,
            india: Math.round(base * Math.max(0.3, 1 - i * 0.09) * 10) / 10,
            overseas:
              Math.round(base * 0.4 * Math.max(0.3, 1 - i * 0.09) * 10) / 10,
          };
        });

  return (
    <div
      className="container max-w-7xl mx-auto px-4 sm:px-6 py-8"
      data-ocid="movie_detail.page"
    >
      {/* Back */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        data-ocid="movie_detail.back.link"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </Link>

      {/* Hero Section */}
      <motion.div
        className="rounded-2xl border border-border bg-card overflow-hidden mb-6"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        data-ocid="movie_detail.hero.card"
      >
        <div className="bg-gradient-to-r from-card via-card to-background/60 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row gap-6">
            {/* Poster placeholder */}
            <div className="w-28 h-40 sm:w-36 sm:h-52 rounded-xl bg-muted/40 border border-border flex-shrink-0 flex items-center justify-center">
              <Clapperboard className="w-10 h-10 text-muted-foreground/30" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-start gap-2 mb-2">
                <VerdictBadge verdict={displayMovie.verdict} size="md" />
                {displayMovie.release_format && (
                  <Badge
                    variant="outline"
                    className="text-xs border-border text-muted-foreground"
                  >
                    {displayMovie.release_format}
                  </Badge>
                )}
                {displayMovie.is_holiday_release &&
                  displayMovie.holiday_name && (
                    <Badge
                      variant="outline"
                      className="text-xs border-primary/40 text-primary/80"
                    >
                      {displayMovie.holiday_name} Release
                    </Badge>
                  )}
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-1">
                {displayMovie.title}
              </h1>

              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-3">
                {displayMovie.release_date && (
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatReleaseDate(displayMovie.release_date)}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5" />
                  {displayMovie.primary_language}
                </span>
                {displayMovie.imdb_rating && (
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {displayMovie.imdb_rating.toFixed(1)} IMDb
                  </span>
                )}
              </div>

              {displayMovie.director && (
                <p className="text-sm text-muted-foreground mb-2">
                  <span className="text-foreground/60 font-medium">
                    Director:
                  </span>{" "}
                  {displayMovie.director}
                </p>
              )}

              {displayMovie.lead_cast.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {displayMovie.lead_cast.slice(0, 4).map((actor) => (
                    <Badge
                      key={actor}
                      variant="secondary"
                      className="text-xs bg-muted/50 text-muted-foreground"
                    >
                      {actor}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Metrics Grid */}
      <motion.div
        className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.4 }}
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
          className="grid grid-cols-3 gap-3 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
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
        transition={{ delay: 0.25, duration: 0.4 }}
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
              className="rounded-xl border border-border bg-card p-4 sm:p-6"
              data-ocid="movie_detail.collections.panel"
            >
              <h3 className="font-display font-semibold text-foreground mb-4">
                Daily Box Office Performance
              </h3>
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart
                  data={chartData}
                  margin={{ top: 4, right: 8, bottom: 0, left: 0 }}
                >
                  <defs>
                    <linearGradient id="colorIndia" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="5%"
                        stopColor="oklch(var(--india-nett))"
                        stopOpacity={0.3}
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
                      borderRadius: 8,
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
                    strokeWidth={2}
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
              <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 rounded-full bg-[oklch(var(--india-nett))] inline-block" />
                  India Nett (₹Cr)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 rounded-full bg-[oklch(var(--overseas-usd))] inline-block" />
                  Overseas ($M)
                </span>
              </div>
            </div>
          </TabsContent>

          {/* Language breakdown */}
          <TabsContent value="languages">
            <div
              className="rounded-xl border border-border bg-card p-4 sm:p-6"
              data-ocid="movie_detail.languages.panel"
            >
              <h3 className="font-display font-semibold text-foreground mb-4">
                Revenue by Language Version
              </h3>
              {languageBreakdown.length === 0 ? (
                <p className="text-sm text-muted-foreground py-8 text-center">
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
                      <div
                        key={lb.id.toString()}
                        className="rounded-lg border border-border bg-muted/20 p-3"
                        data-ocid={`languages.item.${i + 1}`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-foreground text-sm">
                              {lb.language}
                            </span>
                            <Badge
                              variant="outline"
                              className="text-[10px] px-1.5 py-0 border-border text-muted-foreground"
                            >
                              {lb.version_type}
                            </Badge>
                          </div>
                          <span className="font-display font-bold text-[oklch(var(--india-nett))] text-sm">
                            {formatINR(lb.india_net)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 rounded-full bg-muted/40 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[oklch(var(--india-nett))]"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="text-xs text-muted-foreground w-10 text-right">
                            {pct.toFixed(0)}%
                          </span>
                        </div>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          {lb.screen_share_pct && (
                            <span>{lb.screen_share_pct}% screens</span>
                          )}
                          {lb.occupancy_pct && (
                            <span>{lb.occupancy_pct}% occ.</span>
                          )}
                          {lb.opening_day_net && (
                            <span>OD: {formatINR(lb.opening_day_net)}</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}

export default MovieDetail;
