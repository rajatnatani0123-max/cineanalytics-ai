import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { createActor } from "../backend";
import type {
  AddMovieInput,
  ComparisonResult,
  DailyCollection,
  LanguageBreakdown,
  Movie,
} from "../types";

// ─── Helper: unwrap Result<T, E> from Motoko backend ─────────────────────────
function unwrapResult<T>(result: { ok: T } | { err: string }): T {
  if ("ok" in result) return result.ok;
  throw new Error(result.err);
}

// ─────────────────────────────────────────────────────────────────────────────
// useListMovies — fetch all movies
// ─────────────────────────────────────────────────────────────────────────────
export function useListMovies() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Movie[]>({
    queryKey: ["movies"],
    queryFn: async () => {
      if (!actor) return SAMPLE_MOVIES;
      try {
        const raw = await (actor as unknown as BackendActor).list_movies(
          BigInt(100),
          BigInt(0),
          [],
          [],
          [],
        );
        return raw as unknown as Movie[];
      } catch (_err) {
        toast.error("Failed to load movies");
        return SAMPLE_MOVIES;
      }
    },
    enabled: !isFetching,
    staleTime: 30_000,
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// useGetMovie — fetch single movie by ID
// ─────────────────────────────────────────────────────────────────────────────
export function useGetMovie(movieId: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Movie | undefined>({
    queryKey: ["movie", movieId?.toString()],
    queryFn: async () => {
      if (!movieId) return undefined;
      if (!actor) {
        return SAMPLE_MOVIES.find((m) => m.movie_id === movieId);
      }
      try {
        const raw = await (actor as unknown as BackendActor).get_movie(movieId);
        return unwrapResult(raw as { ok: Movie } | { err: string });
      } catch (_err) {
        toast.error("Failed to load movie details");
        return SAMPLE_MOVIES.find((m) => m.movie_id === movieId);
      }
    },
    enabled: !!movieId && !isFetching,
    staleTime: 30_000,
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// useGetCollections — fetch day-wise collections for a movie
// ─────────────────────────────────────────────────────────────────────────────
export function useGetCollections(movieId: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<DailyCollection[]>({
    queryKey: ["collections", movieId?.toString()],
    queryFn: async () => {
      if (!movieId) return [];
      if (!actor) {
        return SAMPLE_COLLECTIONS.filter((c) => c.movie_id === movieId);
      }
      try {
        const raw = await (actor as unknown as BackendActor).get_collections(
          movieId,
        );
        return unwrapResult(raw as { ok: DailyCollection[] } | { err: string });
      } catch (_err) {
        toast.error("Failed to load collections");
        return SAMPLE_COLLECTIONS.filter((c) => c.movie_id === movieId);
      }
    },
    enabled: !!movieId && !isFetching,
    staleTime: 30_000,
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// useGetLanguageBreakdown — per-language revenue
// ─────────────────────────────────────────────────────────────────────────────
export function useGetLanguageBreakdown(movieId: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<LanguageBreakdown[]>({
    queryKey: ["language_breakdown", movieId?.toString()],
    queryFn: async () => {
      if (!movieId) return [];
      if (!actor) {
        return SAMPLE_LANGUAGE_BREAKDOWN.filter(
          (lb) => lb.movie_id === movieId,
        );
      }
      try {
        const raw = await (
          actor as unknown as BackendActor
        ).get_language_breakdown(movieId);
        return unwrapResult(
          raw as { ok: LanguageBreakdown[] } | { err: string },
        );
      } catch (_err) {
        toast.error("Failed to load language breakdown");
        return SAMPLE_LANGUAGE_BREAKDOWN.filter(
          (lb) => lb.movie_id === movieId,
        );
      }
    },
    enabled: !!movieId && !isFetching,
    staleTime: 30_000,
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// useCompareMovies — side-by-side comparison
// ─────────────────────────────────────────────────────────────────────────────
export function useCompareMovies(
  movieIdA: bigint | undefined,
  movieIdB: bigint | undefined,
) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ComparisonResult | undefined>({
    queryKey: ["compare", movieIdA?.toString(), movieIdB?.toString()],
    queryFn: async () => {
      if (!movieIdA || !movieIdB) return undefined;
      if (!actor) {
        const a =
          SAMPLE_MOVIES.find((m) => m.movie_id === movieIdA) ??
          SAMPLE_MOVIES[0];
        const b =
          SAMPLE_MOVIES.find((m) => m.movie_id === movieIdB) ??
          SAMPLE_MOVIES[1];
        return buildComparisonResult(a, b);
      }
      try {
        const raw = await (actor as unknown as BackendActor).compare_movies(
          BigInt(movieIdA),
          BigInt(movieIdB),
        );
        return unwrapResult(raw as { ok: ComparisonResult } | { err: string });
      } catch (_err) {
        toast.error("Failed to compare movies");
        const a =
          SAMPLE_MOVIES.find((m) => m.movie_id === movieIdA) ??
          SAMPLE_MOVIES[0];
        const b =
          SAMPLE_MOVIES.find((m) => m.movie_id === movieIdB) ??
          SAMPLE_MOVIES[1];
        return buildComparisonResult(a, b);
      }
    },
    enabled: !!movieIdA && !!movieIdB && !isFetching,
    staleTime: 60_000,
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// useAddMovie — mutation
// ─────────────────────────────────────────────────────────────────────────────
export function useAddMovie() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation<Movie, Error, AddMovieInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Not connected");
      const result = await (actor as unknown as BackendActor).add_movie(input);
      return result as unknown as Movie;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["movies"] });
    },
  });
}

// ─── Internal type shim ───────────────────────────────────────────────────────
interface BackendActor {
  list_movies(
    limit: bigint,
    offset: bigint,
    language: [] | [string],
    release_year: [] | [bigint],
    verdict: [] | [string],
  ): Promise<unknown>;
  get_movie(id: bigint): Promise<unknown>;
  get_collections(id: bigint): Promise<unknown>;
  get_language_breakdown(id: bigint): Promise<unknown>;
  compare_movies(a: bigint, b: bigint): Promise<unknown>;
  add_movie(input: unknown): Promise<unknown>;
}

// ─── Comparison helper (for sample/fallback data) ─────────────────────────────
function buildComparisonResult(a: Movie, b: Movie): ComparisonResult {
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
    opening_weekend1: Number(
      SAMPLE_COLLECTIONS.filter(
        (c) => c.movie_id === a.movie_id && (c.day_number ?? 0) <= 3,
      ).reduce((s, c) => s + (c.india_net_daily ?? 0n), 0n),
    ),
    opening_weekend2: Number(
      SAMPLE_COLLECTIONS.filter(
        (c) => c.movie_id === b.movie_id && (c.day_number ?? 0) <= 3,
      ).reduce((s, c) => s + (c.india_net_daily ?? 0n), 0n),
    ),
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Sample Data (shown until backend is connected)
// ─────────────────────────────────────────────────────────────────────────────
export const SAMPLE_MOVIES: Movie[] = [
  {
    movie_id: 1n,
    title: "Pathaan",
    title_slug: "pathaan-2023",
    primary_language: "Hindi",
    release_date: "2023-01-25",
    release_year: 2023,
    release_format: "IMAX",
    director: "Siddharth Anand",
    lead_cast: ["Shah Rukh Khan", "Deepika Padukone", "John Abraham"],
    studio: "Yash Raj Films",
    is_franchise: true,
    franchise_name: "YRF Spy Universe",
    is_holiday_release: true,
    holiday_name: "Republic Day",
    budget_inr: 2500000000n,
    india_net: 5430000000n,
    india_gross: 6150000000n,
    india_net_usd: 65000000n,
    overseas_gross: 105000000n,
    worldwide_gross: 170000000n,
    worldwide_gross_inr: 14100000000n,
    opening_screens_india: 5000,
    peak_screens_india: 5200,
    imdb_rating: 5.9,
    audience_score: 78,
    critic_score: 62,
    verdict: "BLOCKBUSTER",
  },
  {
    movie_id: 2n,
    title: "Jawan",
    title_slug: "jawan-2023",
    primary_language: "Hindi",
    release_date: "2023-09-07",
    release_year: 2023,
    release_format: "IMAX",
    director: "Atlee Kumar",
    lead_cast: ["Shah Rukh Khan", "Nayanthara", "Vijay Sethupathi"],
    studio: "Red Chillies Entertainment",
    is_franchise: false,
    is_holiday_release: false,
    budget_inr: 3000000000n,
    india_net: 6400000000n,
    india_gross: 7200000000n,
    india_net_usd: 77000000n,
    overseas_gross: 130000000n,
    worldwide_gross: 207000000n,
    worldwide_gross_inr: 17200000000n,
    opening_screens_india: 5800,
    peak_screens_india: 6000,
    imdb_rating: 6.1,
    audience_score: 82,
    critic_score: 68,
    verdict: "BLOCKBUSTER",
  },
  {
    movie_id: 3n,
    title: "Gadar 2",
    title_slug: "gadar-2-2023",
    primary_language: "Hindi",
    release_date: "2023-08-11",
    release_year: 2023,
    release_format: "2D",
    director: "Anil Sharma",
    lead_cast: ["Sunny Deol", "Ameesha Patel"],
    studio: "Zee Studios",
    is_franchise: true,
    franchise_name: "Gadar",
    is_holiday_release: true,
    holiday_name: "Independence Day",
    budget_inr: 1500000000n,
    india_net: 5250000000n,
    india_gross: 5950000000n,
    india_net_usd: 63000000n,
    overseas_gross: 26000000n,
    worldwide_gross: 89000000n,
    worldwide_gross_inr: 7400000000n,
    opening_screens_india: 4600,
    peak_screens_india: 5000,
    imdb_rating: 4.2,
    audience_score: 85,
    critic_score: 35,
    verdict: "BLOCKBUSTER",
  },
  {
    movie_id: 4n,
    title: "Animal",
    title_slug: "animal-2023",
    primary_language: "Hindi",
    release_date: "2023-12-01",
    release_year: 2023,
    release_format: "2D",
    director: "Sandeep Reddy Vanga",
    lead_cast: ["Ranbir Kapoor", "Rashmika Mandanna", "Anil Kapoor"],
    studio: "T-Series Films",
    is_franchise: false,
    is_holiday_release: false,
    budget_inr: 2000000000n,
    india_net: 5530000000n,
    india_gross: 6250000000n,
    india_net_usd: 66000000n,
    overseas_gross: 84000000n,
    worldwide_gross: 150000000n,
    worldwide_gross_inr: 12500000000n,
    opening_screens_india: 5800,
    peak_screens_india: 5900,
    imdb_rating: 7.2,
    audience_score: 81,
    critic_score: 44,
    verdict: "BLOCKBUSTER",
  },
  {
    movie_id: 5n,
    title: "Rocky Aur Rani Kii Prem Kahaani",
    title_slug: "rocky-rani-2023",
    primary_language: "Hindi",
    release_date: "2023-07-28",
    release_year: 2023,
    release_format: "2D",
    director: "Karan Johar",
    lead_cast: ["Ranveer Singh", "Alia Bhatt"],
    studio: "Dharma Productions",
    is_franchise: false,
    is_holiday_release: false,
    budget_inr: 2200000000n,
    india_net: 1680000000n,
    india_gross: 1900000000n,
    india_net_usd: 20000000n,
    overseas_gross: 25000000n,
    worldwide_gross: 45000000n,
    worldwide_gross_inr: 3800000000n,
    opening_screens_india: 3800,
    peak_screens_india: 4000,
    imdb_rating: 6.6,
    audience_score: 68,
    critic_score: 71,
    verdict: "HIT",
  },
  {
    movie_id: 6n,
    title: "Adipurush",
    title_slug: "adipurush-2023",
    primary_language: "Hindi",
    release_date: "2023-06-16",
    release_year: 2023,
    release_format: "3D",
    director: "Om Raut",
    lead_cast: ["Prabhas", "Kriti Sanon", "Saif Ali Khan"],
    studio: "T-Series Films",
    is_franchise: false,
    is_holiday_release: false,
    budget_inr: 5000000000n,
    india_net: 1200000000n,
    india_gross: 1400000000n,
    india_net_usd: 14500000n,
    overseas_gross: 21000000n,
    worldwide_gross: 35500000n,
    worldwide_gross_inr: 2950000000n,
    opening_screens_india: 4500,
    peak_screens_india: 4800,
    imdb_rating: 3.0,
    audience_score: 35,
    critic_score: 22,
    verdict: "DISASTER",
  },
];

export const SAMPLE_COLLECTIONS: DailyCollection[] = [
  // Pathaan Day 1-10
  ...Array.from({ length: 10 }, (_, i) => ({
    id: BigInt(i + 1),
    movie_id: 1n,
    collection_date: `2023-01-${String(25 + i).padStart(2, "0")}`,
    day_number: i + 1,
    release_phase:
      i === 0
        ? ("DAY_1" as const)
        : i < 3
          ? ("OPENING_WEEKEND" as const)
          : ("WEEK_1" as const),
    india_net_daily: BigInt(
      Math.round([106, 97, 78, 61, 52, 48, 44, 38, 33, 28][i] * 1_00_00_000),
    ),
    india_net_usd: BigInt(
      Math.round([106, 97, 78, 61, 52, 48, 44, 38, 33, 28][i] * 120_000),
    ),
    overseas_daily_usd: BigInt(
      Math.round([106, 97, 78, 61, 52, 48, 44, 38, 33, 28][i] * 90_000),
    ),
    worldwide_daily_usd: BigInt(
      Math.round([106, 97, 78, 61, 52, 48, 44, 38, 33, 28][i] * 210_000),
    ),
    screen_count: 5000 - i * 100,
    occupancy_pct: Math.max(15, 95 - i * 8),
    is_estimate: false,
  })),
  // Jawan Day 1-10
  ...Array.from({ length: 10 }, (_, i) => ({
    id: BigInt(i + 101),
    movie_id: 2n,
    collection_date: `2023-09-${String(7 + i).padStart(2, "0")}`,
    day_number: i + 1,
    release_phase:
      i === 0
        ? ("DAY_1" as const)
        : i < 3
          ? ("OPENING_WEEKEND" as const)
          : ("WEEK_1" as const),
    india_net_daily: BigInt(
      Math.round([130, 115, 91, 74, 63, 55, 49, 41, 36, 30][i] * 1_00_00_000),
    ),
    india_net_usd: BigInt(
      Math.round([130, 115, 91, 74, 63, 55, 49, 41, 36, 30][i] * 120_000),
    ),
    overseas_daily_usd: BigInt(
      Math.round([130, 115, 91, 74, 63, 55, 49, 41, 36, 30][i] * 130_000),
    ),
    worldwide_daily_usd: BigInt(
      Math.round([130, 115, 91, 74, 63, 55, 49, 41, 36, 30][i] * 250_000),
    ),
    screen_count: 5800 - i * 120,
    occupancy_pct: Math.max(18, 100 - i * 9),
    is_estimate: false,
  })),
];

export const SAMPLE_LANGUAGE_BREAKDOWN: LanguageBreakdown[] = [
  // Pathaan
  {
    id: 1n,
    movie_id: 1n,
    language: "Hindi",
    version_type: "ORIGINAL",
    screen_share_pct: 72,
    screen_count: 3600,
    india_net: 3910000000n,
    worldwide_gross_usd: 122000000n,
    opening_day_net: 76000000n,
    opening_weekend_net: 210000000n,
    week_1_net: 340000000n,
    occupancy_pct: 88,
  },
  {
    id: 2n,
    movie_id: 1n,
    language: "Tamil",
    version_type: "DUBBED",
    screen_share_pct: 14,
    screen_count: 700,
    india_net: 760000000n,
    worldwide_gross_usd: 24000000n,
    opening_day_net: 15000000n,
    opening_weekend_net: 42000000n,
    week_1_net: 68000000n,
    occupancy_pct: 72,
  },
  {
    id: 3n,
    movie_id: 1n,
    language: "Telugu",
    version_type: "DUBBED",
    screen_share_pct: 14,
    screen_count: 700,
    india_net: 760000000n,
    worldwide_gross_usd: 24000000n,
    opening_day_net: 15000000n,
    opening_weekend_net: 42000000n,
    week_1_net: 68000000n,
    occupancy_pct: 70,
  },
  // Jawan
  {
    id: 4n,
    movie_id: 2n,
    language: "Hindi",
    version_type: "ORIGINAL",
    screen_share_pct: 65,
    screen_count: 3770,
    india_net: 4160000000n,
    worldwide_gross_usd: 134000000n,
    opening_day_net: 84000000n,
    opening_weekend_net: 240000000n,
    week_1_net: 390000000n,
    occupancy_pct: 92,
  },
  {
    id: 5n,
    movie_id: 2n,
    language: "Tamil",
    version_type: "ORIGINAL",
    screen_share_pct: 20,
    screen_count: 1160,
    india_net: 1280000000n,
    worldwide_gross_usd: 41000000n,
    opening_day_net: 26000000n,
    opening_weekend_net: 74000000n,
    week_1_net: 120000000n,
    occupancy_pct: 85,
  },
  {
    id: 6n,
    movie_id: 2n,
    language: "Telugu",
    version_type: "DUBBED",
    screen_share_pct: 15,
    screen_count: 870,
    india_net: 960000000n,
    worldwide_gross_usd: 31000000n,
    opening_day_net: 20000000n,
    opening_weekend_net: 56000000n,
    week_1_net: 90000000n,
    occupancy_pct: 80,
  },
];
