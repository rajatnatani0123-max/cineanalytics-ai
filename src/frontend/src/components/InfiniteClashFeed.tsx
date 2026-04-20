import { Clapperboard, Flame, Swords } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  SAMPLE_MOVIES,
  useActorComparison,
  useCompareMovies,
} from "../hooks/useMovies";
import type { ClashPair } from "../types";
import { ComparisonCard } from "./ComparisonCard";
import { SkeletonCard } from "./SkeletonCard";

// ─── All pre-made clash pairs (film IDs from SAMPLE_MOVIES 1–6) ──────────────
// movie_id -> 1=Pathaan, 2=Jawan, 3=Gadar2, 4=Animal, 5=RockyRani, 6=Adipurush
const ALL_CLASH_PAIRS: ClashPair[] = [
  {
    id: "clash-1",
    film1Id: 1n,
    film2Id: 2n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Shah Rukh Khan",
  },
  {
    id: "clash-2",
    film1Id: 2n,
    film2Id: 4n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Ranbir Kapoor",
  },
  {
    id: "clash-3",
    film1Id: 3n,
    film2Id: 1n,
    actor1Name: "Sunny Deol",
    actor2Name: "Shah Rukh Khan",
  },
  {
    id: "clash-4",
    film1Id: 4n,
    film2Id: 1n,
    actor1Name: "Ranbir Kapoor",
    actor2Name: "Shah Rukh Khan",
  },
  {
    id: "clash-5",
    film1Id: 2n,
    film2Id: 3n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Sunny Deol",
  },
  {
    id: "clash-6",
    film1Id: 4n,
    film2Id: 3n,
    actor1Name: "Ranbir Kapoor",
    actor2Name: "Sunny Deol",
  },
  {
    id: "clash-7",
    film1Id: 1n,
    film2Id: 4n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Ranbir Kapoor",
  },
  {
    id: "clash-8",
    film1Id: 5n,
    film2Id: 6n,
    actor1Name: "Ranveer Singh",
    actor2Name: "Prabhas",
  },
  {
    id: "clash-9",
    film1Id: 2n,
    film2Id: 6n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Prabhas",
  },
  {
    id: "clash-10",
    film1Id: 3n,
    film2Id: 4n,
    actor1Name: "Sunny Deol",
    actor2Name: "Ranbir Kapoor",
  },
  {
    id: "clash-11",
    film1Id: 1n,
    film2Id: 3n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Sunny Deol",
  },
  {
    id: "clash-12",
    film1Id: 4n,
    film2Id: 6n,
    actor1Name: "Ranbir Kapoor",
    actor2Name: "Prabhas",
  },
  {
    id: "clash-13",
    film1Id: 2n,
    film2Id: 5n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Ranveer Singh",
  },
  {
    id: "clash-14",
    film1Id: 1n,
    film2Id: 6n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Prabhas",
  },
  {
    id: "clash-15",
    film1Id: 3n,
    film2Id: 5n,
    actor1Name: "Sunny Deol",
    actor2Name: "Ranveer Singh",
  },
  {
    id: "clash-16",
    film1Id: 4n,
    film2Id: 5n,
    actor1Name: "Ranbir Kapoor",
    actor2Name: "Ranveer Singh",
  },
  {
    id: "clash-17",
    film1Id: 1n,
    film2Id: 5n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Ranveer Singh",
  },
  {
    id: "clash-18",
    film1Id: 3n,
    film2Id: 6n,
    actor1Name: "Sunny Deol",
    actor2Name: "Prabhas",
  },
  {
    id: "clash-19",
    film1Id: 2n,
    film2Id: 1n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Shah Rukh Khan",
  },
  {
    id: "clash-20",
    film1Id: 5n,
    film2Id: 4n,
    actor1Name: "Ranveer Singh",
    actor2Name: "Ranbir Kapoor",
  },
  {
    id: "clash-21",
    film1Id: 6n,
    film2Id: 3n,
    actor1Name: "Prabhas",
    actor2Name: "Sunny Deol",
  },
  {
    id: "clash-22",
    film1Id: 1n,
    film2Id: 4n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Ranbir Kapoor",
  },
  {
    id: "clash-23",
    film1Id: 2n,
    film2Id: 4n,
    actor1Name: "Shah Rukh Khan",
    actor2Name: "Ranbir Kapoor",
  },
  {
    id: "clash-24",
    film1Id: 5n,
    film2Id: 1n,
    actor1Name: "Ranveer Singh",
    actor2Name: "Shah Rukh Khan",
  },
  {
    id: "clash-25",
    film1Id: 6n,
    film2Id: 1n,
    actor1Name: "Prabhas",
    actor2Name: "Shah Rukh Khan",
  },
  {
    id: "clash-26",
    film1Id: 3n,
    film2Id: 2n,
    actor1Name: "Sunny Deol",
    actor2Name: "Shah Rukh Khan",
  },
  {
    id: "clash-27",
    film1Id: 6n,
    film2Id: 4n,
    actor1Name: "Prabhas",
    actor2Name: "Ranbir Kapoor",
  },
  {
    id: "clash-28",
    film1Id: 5n,
    film2Id: 3n,
    actor1Name: "Ranveer Singh",
    actor2Name: "Sunny Deol",
  },
];

const INITIAL_COUNT = 4;
const BATCH_SIZE = 3;
const LOAD_DELAY = 600;

// ─── Per-item card: loads comparison data and renders ────────────────────────
interface ClashItemProps {
  pair: ClashPair;
  globalIndex: number;
}

function ClashItem({ pair, globalIndex }: ClashItemProps) {
  const { data: result } = useCompareMovies(pair.film1Id, pair.film2Id);
  const actorComparison = useActorComparison(pair.actor1Name, pair.actor2Name);

  const film1 = useMemo(
    () => SAMPLE_MOVIES.find((m) => m.movie_id === pair.film1Id),
    [pair.film1Id],
  );
  const film2 = useMemo(
    () => SAMPLE_MOVIES.find((m) => m.movie_id === pair.film2Id),
    [pair.film2Id],
  );

  if (!film1 || !film2 || !result) {
    return <SkeletonCard />;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.55,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: (globalIndex % BATCH_SIZE) * 0.12,
      }}
      data-ocid={`clash.item.${globalIndex + 1}`}
    >
      <ComparisonCard
        film1={film1}
        film2={film2}
        result={result}
        actorComparison={actorComparison}
      />
    </motion.div>
  );
}

// ─── Animated loading spinner ────────────────────────────────────────────────
function LoadingPulse() {
  return (
    <motion.div
      className="flex flex-col items-center gap-4 py-10"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      data-ocid="clash.feed.loading_state"
    >
      {/* Cinematic spinning reel */}
      <div className="relative w-14 h-14">
        <motion.div className="absolute inset-0 rounded-full border-2 border-[oklch(var(--primary)/0.15)]" />
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-[oklch(var(--primary))] border-r-[oklch(var(--primary)/0.4)]"
          animate={{ rotate: 360 }}
          transition={{
            duration: 0.9,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <Swords className="w-5 h-5 text-[oklch(var(--primary)/0.6)]" />
        </div>
      </div>
      {/* Flickering dots */}
      <div className="flex items-center gap-1.5">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-[oklch(var(--primary)/0.5)]"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{
              duration: 1,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>
      <p className="text-xs text-muted-foreground tracking-wider uppercase font-medium">
        Loading next battles…
      </p>
    </motion.div>
  );
}

// ─── End-of-feed message ──────────────────────────────────────────────────────
function AllClashesSeenMessage() {
  return (
    <motion.div
      className="flex flex-col items-center gap-5 py-14 px-4 text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      data-ocid="clash.feed.empty_state"
    >
      {/* Icon cluster */}
      <div className="relative">
        <div className="w-16 h-16 rounded-2xl bg-[oklch(var(--primary)/0.1)] border border-[oklch(var(--primary)/0.2)] flex items-center justify-center">
          <Clapperboard className="w-7 h-7 text-[oklch(var(--primary)/0.7)]" />
        </div>
        <motion.div
          className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[oklch(var(--chart-1)/0.15)] border border-[oklch(var(--chart-1)/0.3)] flex items-center justify-center"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        >
          <Flame className="w-3 h-3 text-[oklch(var(--chart-1))]" />
        </motion.div>
      </div>

      {/* Headline */}
      <div className="space-y-2">
        <h3 className="font-display font-bold text-lg text-foreground">
          You've seen all the clashes!
        </h3>
        <p className="text-sm text-muted-foreground max-w-xs">
          You've witnessed every pre-made battle.{" "}
          <span className="text-foreground/80 font-medium">
            Start your own above
          </span>{" "}
          to create a custom head-to-head.
        </p>
      </div>

      {/* Decorative divider */}
      <div className="flex items-center gap-3 w-full max-w-xs">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent to-border/60" />
        <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground/50 font-medium">
          The end
        </span>
        <div className="flex-1 h-px bg-gradient-to-l from-transparent to-border/60" />
      </div>
    </motion.div>
  );
}

// ─── Main InfiniteClashFeed ───────────────────────────────────────────────────
export function InfiniteClashFeed() {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [isLoading, setIsLoading] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const visiblePairs = useMemo(
    () => ALL_CLASH_PAIRS.slice(0, visibleCount),
    [visibleCount],
  );
  const hasMore = visibleCount < ALL_CLASH_PAIRS.length;

  const loadMore = useCallback(() => {
    if (isLoading || !hasMore) return;
    setIsLoading(true);
    setTimeout(() => {
      setVisibleCount((prev) =>
        Math.min(prev + BATCH_SIZE, ALL_CLASH_PAIRS.length),
      );
      setIsLoading(false);
    }, LOAD_DELAY);
  }, [isLoading, hasMore]);

  // IntersectionObserver triggers loadMore on sentinel visibility
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      { rootMargin: "300px" },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [loadMore]);

  return (
    <div className="space-y-6" data-ocid="clash.feed">
      {/* Feed items with staggered entrance animations */}
      <AnimatePresence initial={false}>
        {visiblePairs.map((pair, index) => (
          <ClashItem key={pair.id} pair={pair} globalIndex={index} />
        ))}
      </AnimatePresence>

      {/* Animated loading spinner while fetching next batch */}
      <AnimatePresence>
        {isLoading && <LoadingPulse key="loading-pulse" />}
      </AnimatePresence>

      {/* Scroll sentinel — invisible trigger point for IntersectionObserver */}
      {hasMore && !isLoading && (
        <div ref={sentinelRef} className="h-4" aria-hidden="true" />
      )}

      {/* End-of-feed message when all pairs are exhausted */}
      <AnimatePresence>
        {!hasMore && !isLoading && <AllClashesSeenMessage key="all-seen" />}
      </AnimatePresence>
    </div>
  );
}
