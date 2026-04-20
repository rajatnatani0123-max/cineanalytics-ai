import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Award, Shuffle, Star, Swords, Trophy, User } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { ActorSelector } from "../components/ActorSelector";
import { ComparisonCard } from "../components/ComparisonCard";
import { FilmSelector } from "../components/FilmSelector";
import { InfiniteClashFeed } from "../components/InfiniteClashFeed";
import { SkeletonCard } from "../components/SkeletonCard";
import {
  SAMPLE_MOVIES,
  useActorComparison,
  useClashSelection,
  useCompareMovies,
} from "../hooks/useMovies";
import type { ActorFilm } from "../types";

// ─── Actor Career Panel ───────────────────────────────────────────────────────
function ActorCareerPanel({
  actor1Name,
  actor2Name,
}: {
  actor1Name: string;
  actor2Name: string;
}) {
  const comparison = useActorComparison(actor1Name, actor2Name);
  if (!comparison) return null;

  const metrics = [
    {
      label: "Career Revenue",
      val1: `₹${(comparison.careerRevenue1 / 100).toFixed(0)}B`,
      val2: `₹${(comparison.careerRevenue2 / 100).toFixed(0)}B`,
      raw1: comparison.careerRevenue1,
      raw2: comparison.careerRevenue2,
      winner: comparison.winnerPerMetric.careerRevenue,
    },
    {
      label: "Films",
      val1: `${comparison.filmographyCount1}`,
      val2: `${comparison.filmographyCount2}`,
      raw1: comparison.filmographyCount1,
      raw2: comparison.filmographyCount2,
      winner: comparison.winnerPerMetric.filmographyCount,
    },
    {
      label: "Avg. Rating",
      val1: `${comparison.avgRating1.toFixed(1)}★`,
      val2: `${comparison.avgRating2.toFixed(1)}★`,
      raw1: comparison.avgRating1,
      raw2: comparison.avgRating2,
      winner: comparison.winnerPerMetric.avgRating,
    },
  ];

  const wins1 = metrics.filter((m) => m.winner === 1).length;
  const wins2 = metrics.filter((m) => m.winner === 2).length;
  const overallWinner = wins1 >= wins2 ? 1 : 2;

  return (
    <motion.div
      className="rounded-2xl border border-border overflow-hidden animate-clash-scale-entrance"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.34, 1.1, 0.64, 1] }}
      data-ocid="clash.actor_career.card"
    >
      {/* Header split */}
      <div className="grid grid-cols-2 divide-x divide-border">
        {/* Actor 1 */}
        <div
          className={`p-5 transition-cinematic ${
            overallWinner === 1
              ? "bg-[oklch(var(--chart-1)/0.08)] border-b-2 border-[oklch(var(--chart-1)/0.4)]"
              : "bg-muted/10 border-b-2 border-border/30"
          }`}
        >
          <div className="flex flex-col gap-2">
            <div className="w-10 h-10 rounded-full bg-muted/50 border border-border/60 flex items-center justify-center">
              <User className="w-5 h-5 text-muted-foreground/60" />
            </div>
            <h3 className="font-display font-bold text-base text-foreground leading-tight">
              {comparison.actor1}
            </h3>
            {overallWinner === 1 && (
              <div className="flex items-center gap-1.5 animate-clash-fade-in">
                <Trophy className="w-3.5 h-3.5 text-[oklch(var(--chart-1))]" />
                <span className="text-xs text-[oklch(var(--chart-1))] font-semibold">
                  Career Winner
                </span>
              </div>
            )}
          </div>
        </div>
        {/* Actor 2 */}
        <div
          className={`p-5 transition-cinematic ${
            overallWinner === 2
              ? "bg-[oklch(var(--chart-1)/0.08)] border-b-2 border-[oklch(var(--chart-1)/0.4)]"
              : "bg-muted/10 border-b-2 border-border/30"
          }`}
        >
          <div className="flex flex-col gap-2 items-end text-right">
            <div className="w-10 h-10 rounded-full bg-muted/50 border border-border/60 flex items-center justify-center">
              <User className="w-5 h-5 text-muted-foreground/60" />
            </div>
            <h3 className="font-display font-bold text-base text-foreground leading-tight">
              {comparison.actor2}
            </h3>
            {overallWinner === 2 && (
              <div className="flex items-center gap-1.5 justify-end animate-clash-fade-in">
                <span className="text-xs text-[oklch(var(--chart-1))] font-semibold">
                  Career Winner
                </span>
                <Trophy className="w-3.5 h-3.5 text-[oklch(var(--chart-1))]" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* VS divider */}
      <div className="flex items-center justify-center bg-muted/20 py-1.5 border-b border-border/30">
        <span className="text-[11px] font-display font-bold text-[oklch(var(--primary)/0.8)] tracking-[0.3em] uppercase">
          Careers
        </span>
      </div>

      {/* Metric rows */}
      <div className="px-5 py-3 space-y-1">
        {metrics.map((m, i) => {
          const max = Math.max(m.raw1, m.raw2, 1);
          const bar1 = (m.raw1 / max) * 100;
          const bar2 = (m.raw2 / max) * 100;
          return (
            <div
              key={m.label}
              className="py-3 border-b border-border/30 last:border-0 animate-clash-delta-appear"
              style={{ animationDelay: `${i * 120}ms` }}
              data-ocid={`clash.actor_metric.${i + 1}`}
            >
              <div className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground text-center mb-2 font-medium">
                {m.label}
              </div>
              <div className="grid grid-cols-[1fr_auto_1fr] gap-3 items-center">
                {/* Actor 1 value + bar */}
                <div className="flex flex-col items-end gap-1">
                  <span
                    className={`font-mono font-semibold text-sm ${m.winner === 1 ? "text-[oklch(var(--chart-1))]" : "text-muted-foreground/60"}`}
                  >
                    {m.winner === 1 && (
                      <span className="mr-1 text-[10px]">▲</span>
                    )}
                    {m.val1}
                  </span>
                  <div className="w-full h-1 rounded-full bg-muted/40 overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${m.winner === 1 ? "bg-[oklch(var(--chart-1))]" : "bg-muted-foreground/30"}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${bar1}%` }}
                      transition={{
                        delay: i * 0.12 + 0.4,
                        duration: 0.7,
                        ease: "easeOut",
                      }}
                    />
                  </div>
                </div>
                {/* Center dot */}
                <div className="w-1.5 h-1.5 rounded-full bg-border" />
                {/* Actor 2 value + bar */}
                <div className="flex flex-col items-start gap-1">
                  <span
                    className={`font-mono font-semibold text-sm ${m.winner === 2 ? "text-[oklch(var(--chart-1))]" : "text-muted-foreground/60"}`}
                  >
                    {m.val2}
                    {m.winner === 2 && (
                      <span className="ml-1 text-[10px]">▲</span>
                    )}
                  </span>
                  <div className="w-full h-1 rounded-full bg-muted/40 overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${m.winner === 2 ? "bg-[oklch(var(--chart-1))]" : "bg-muted-foreground/30"}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${bar2}%` }}
                      transition={{
                        delay: i * 0.12 + 0.4,
                        duration: 0.7,
                        ease: "easeOut",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Top films grid */}
      <div className="grid grid-cols-2 divide-x divide-border border-t border-border/30">
        <FilmographyColumn
          actor={comparison.actor1}
          films={comparison.topFilms1}
          side="left"
        />
        <FilmographyColumn
          actor={comparison.actor2}
          films={comparison.topFilms2}
          side="right"
        />
      </div>

      {/* Win tally */}
      <div className="grid grid-cols-2 divide-x divide-border border-t border-border/30 bg-muted/10">
        <div
          className={`text-center py-3 font-display font-bold text-sm transition-cinematic ${
            overallWinner === 1
              ? "text-[oklch(var(--chart-1))]"
              : "text-muted-foreground"
          }`}
        >
          {wins1} wins {overallWinner === 1 && "🏆"}
        </div>
        <div
          className={`text-center py-3 font-display font-bold text-sm transition-cinematic ${
            overallWinner === 2
              ? "text-[oklch(var(--chart-1))]"
              : "text-muted-foreground"
          }`}
        >
          {overallWinner === 2 && "🏆 "} {wins2} wins
        </div>
      </div>
    </motion.div>
  );
}

function FilmographyColumn({
  films,
  side,
}: {
  actor: string;
  films: ActorFilm[];
  side: "left" | "right";
}) {
  return (
    <div className={`p-4 ${side === "right" ? "text-right" : ""}`}>
      <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground mb-3 font-medium">
        Top Films
      </p>
      <div className="space-y-2">
        {films.map((f) => (
          <div
            key={`${f.title}-${f.year}`}
            className={`flex items-center gap-2 ${side === "right" ? "flex-row-reverse" : ""}`}
          >
            <Star className="w-3 h-3 text-amber-400 shrink-0" />
            <div className={`min-w-0 ${side === "right" ? "text-right" : ""}`}>
              <p className="text-xs font-medium text-foreground truncate">
                {f.title}
              </p>
              <p className="text-[10px] text-muted-foreground">
                ₹{f.boxOffice}Cr · {f.year}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Custom Clash Panel ───────────────────────────────────────────────────────
function CustomClashPanel() {
  const {
    film1Id,
    film2Id,
    actor1Name,
    actor2Name,
    setFilm1Id,
    setFilm2Id,
    setActor1Name,
    setActor2Name,
  } = useClashSelection();
  const [submitted, setSubmitted] = useState(false);

  const { data: result, isLoading } = useCompareMovies(
    submitted ? film1Id : undefined,
    submitted ? film2Id : undefined,
  );
  const actorComparison = useActorComparison(actor1Name, actor2Name);

  const film1 = film1Id
    ? SAMPLE_MOVIES.find((m) => m.movie_id === film1Id)
    : undefined;
  const film2 = film2Id
    ? SAMPLE_MOVIES.find((m) => m.movie_id === film2Id)
    : undefined;

  function handleRandom() {
    const shuffled = [...SAMPLE_MOVIES].sort(() => Math.random() - 0.5);
    setFilm1Id(shuffled[0].movie_id);
    setFilm2Id(shuffled[1].movie_id);
    setSubmitted(false);
  }

  function handleClash() {
    if (film1Id && film2Id) setSubmitted(true);
  }

  const canClash = !!film1Id && !!film2Id && film1Id !== film2Id;
  const hasActors = !!actor1Name && !!actor2Name;

  return (
    <div className="space-y-5" data-ocid="clash.custom_panel">
      {/* Builder card */}
      <div className="rounded-2xl border border-border bg-card p-5 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display font-semibold text-foreground">
              Build Your Clash
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Films + Actor Careers
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRandom}
            className="text-xs text-muted-foreground hover:text-[oklch(var(--primary))] gap-1.5"
            data-ocid="clash.random_button"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Random
          </Button>
        </div>

        {/* Film selectors */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Swords className="w-3.5 h-3.5 text-[oklch(var(--primary)/0.7)]" />
            <p className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground font-medium">
              Films
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <p className="text-[10px] text-muted-foreground/70">Film 1</p>
              <FilmSelector
                value={film1Id}
                onSelect={(id) => {
                  setFilm1Id(id);
                  setSubmitted(false);
                }}
                placeholder="Pick first film…"
                excludeId={film2Id}
                data-ocid="clash.film1_selector"
              />
            </div>
            <div className="space-y-1.5">
              <p className="text-[10px] text-muted-foreground/70">Film 2</p>
              <FilmSelector
                value={film2Id}
                onSelect={(id) => {
                  setFilm2Id(id);
                  setSubmitted(false);
                }}
                placeholder="Pick second film…"
                excludeId={film1Id}
                data-ocid="clash.film2_selector"
              />
            </div>
          </div>
        </div>

        {/* Separator */}
        <div className="relative">
          <Separator className="border-border/40" />
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 -translate-y-1/2 top-1/2 px-2 bg-card">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground/60 font-medium">
              + careers
            </span>
          </div>
        </div>

        {/* Actor selectors */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Award className="w-3.5 h-3.5 text-[oklch(var(--secondary)/0.8)]" />
            <p className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground font-medium">
              Actor Careers{" "}
              <span className="normal-case tracking-normal text-muted-foreground/50 text-[10px]">
                (optional)
              </span>
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <p className="text-[10px] text-muted-foreground/70">Actor 1</p>
              <ActorSelector
                value={actor1Name}
                onSelect={setActor1Name}
                placeholder="Compare careers…"
                excludeName={actor2Name}
                data-ocid="clash.actor1_selector"
              />
            </div>
            <div className="space-y-1.5">
              <p className="text-[10px] text-muted-foreground/70">Actor 2</p>
              <ActorSelector
                value={actor2Name}
                onSelect={setActor2Name}
                placeholder="Compare careers…"
                excludeName={actor1Name}
                data-ocid="clash.actor2_selector"
              />
            </div>
          </div>
        </div>

        {/* Start button */}
        <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
          <Button
            onClick={handleClash}
            disabled={!canClash}
            className="w-full gap-2.5 font-display font-bold text-sm py-5 bg-[oklch(var(--primary))] hover:bg-[oklch(var(--primary)/0.85)] text-background rounded-xl transition-cinematic"
            data-ocid="clash.submit_button"
          >
            <Swords className="w-4 h-4" />
            START CLASH
          </Button>
        </motion.div>
      </div>

      {/* Loading state */}
      {submitted && isLoading && (
        <div
          data-ocid="clash.result.loading_state"
          className="space-y-4 animate-clash-fade-in"
        >
          <SkeletonCard />
        </div>
      )}

      {/* Film comparison result */}
      {submitted && result && film1 && film2 && !isLoading && (
        <div
          className="space-y-5 animate-clash-fade-in"
          data-ocid="clash.result.card"
        >
          <ComparisonCard
            film1={film1}
            film2={film2}
            result={result}
            actorComparison={actorComparison}
          />

          {/* Actor career breakdown (separate, expanded) */}
          {hasActors && (
            <div className="space-y-2" data-ocid="clash.actor_career.section">
              <div className="flex items-center gap-2 px-1">
                <Award className="w-4 h-4 text-[oklch(var(--secondary)/0.8)]" />
                <h3 className="font-display font-semibold text-foreground text-sm">
                  Career Head-to-Head
                </h3>
                <Badge
                  variant="outline"
                  className="text-[10px] border-[oklch(var(--secondary)/0.4)] text-[oklch(var(--secondary)/0.9)]"
                >
                  {actor1Name} vs {actor2Name}
                </Badge>
              </div>
              <ActorCareerPanel
                actor1Name={actor1Name}
                actor2Name={actor2Name}
              />
            </div>
          )}
        </div>
      )}

      {/* Hint: no actors selected but films are set */}
      {submitted && result && film1 && film2 && !hasActors && (
        <motion.p
          className="text-xs text-muted-foreground/60 text-center py-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Add actors above to unlock career head-to-head comparison
        </motion.p>
      )}
    </div>
  );
}

// ─── ClashMode Page ───────────────────────────────────────────────────────────
export function ClashMode() {
  return (
    <div className="min-h-screen" data-ocid="clash.page">
      {/* ── Cinematic Hero Header ──────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-card border-b border-border">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-[oklch(var(--destructive)/0.06)] via-transparent to-[oklch(var(--primary)/0.05)] pointer-events-none" />
        <div className="absolute -left-20 top-0 w-64 h-full rounded-full bg-[oklch(var(--destructive)/0.06)] blur-3xl pointer-events-none" />
        <div className="absolute -right-20 top-0 w-64 h-full rounded-full bg-[oklch(var(--primary)/0.07)] blur-3xl pointer-events-none" />
        {/* Animated diagonal stripe */}
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, oklch(var(--primary)) 0, oklch(var(--primary)) 1px, transparent 0, transparent 50%)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative container max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-xl bg-[oklch(var(--primary)/0.15)] border border-[oklch(var(--primary)/0.3)] flex items-center justify-center">
                <Swords className="w-4 h-4 text-[oklch(var(--primary))]" />
              </div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[oklch(var(--primary)/0.7)] font-semibold">
                Head-to-Head
              </span>
            </div>

            <h1 className="font-display font-bold text-foreground leading-none mb-3">
              <span className="text-5xl sm:text-6xl md:text-7xl block">
                CLASH
              </span>
              <span className="text-4xl sm:text-5xl md:text-6xl block text-[oklch(var(--primary))]">
                MODE
              </span>
            </h1>

            <p className="text-muted-foreground text-base sm:text-lg italic font-display mt-4 mb-2">
              Films meet.{" "}
              <span className="text-foreground/80 not-italic font-semibold">
                Legends collide.
              </span>
            </p>
            <p className="text-sm text-muted-foreground/60">
              Compare box office · careers · legacies — then scroll for more
              battles.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── Page Body ─────────────────────────────────────────────────────── */}
      <div className="container max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        {/* Clash builder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
        >
          <CustomClashPanel />
        </motion.div>

        {/* Divider between custom clash and infinite feed */}
        <div
          className="relative flex items-center gap-4"
          data-ocid="clash.feed.divider"
        >
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-border" />
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border/60">
            <span className="w-1.5 h-1.5 rounded-full bg-[oklch(var(--chart-1))] animate-pulse" />
            <span className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground font-medium">
              Featured Battles
            </span>
            <Badge
              variant="outline"
              className="text-[9px] px-1.5 py-0 border-border/60 text-muted-foreground"
            >
              ∞ Infinite
            </Badge>
          </div>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent via-border to-border" />
        </div>

        {/* Infinite clash feed */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <InfiniteClashFeed />
        </motion.div>
      </div>
    </div>
  );
}

export default ClashMode;
