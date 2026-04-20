// ─────────────────────────────────────────────────────────────────────────────
// CineAnalytics AI — Shared Types
// ─────────────────────────────────────────────────────────────────────────────

export type Verdict =
  | "BLOCKBUSTER"
  | "HIT"
  | "AVERAGE"
  | "BELOW_AVERAGE"
  | "FLOP"
  | "DISASTER";

export type VersionType = "ORIGINAL" | "DUBBED" | "SUBTITLED";

export type ReleaseFormat = "2D" | "3D" | "IMAX" | "4DX" | "PLF" | "IMAX_3D";

export type ContentRating =
  | "U"
  | "UA"
  | "A"
  | "S"
  | "G"
  | "PG"
  | "PG13"
  | "R"
  | "NC17";

export type ReleasePhase =
  | "ADVANCE"
  | "DAY_1"
  | "OPENING_WEEKEND"
  | "WEEK_1"
  | "WEEK_2"
  | "EXTENDED"
  | "TOTAL";

// ─── Movie ────────────────────────────────────────────────────────────────────
export interface Movie {
  movie_id: bigint;
  title: string;
  title_slug: string;
  primary_language: string;
  release_date: string;
  release_year: number;
  release_format: ReleaseFormat;
  content_rating?: ContentRating;
  director?: string;
  lead_cast: string[];
  studio?: string;
  is_franchise: boolean;
  franchise_name?: string;
  is_holiday_release: boolean;
  holiday_name?: string;

  budget_inr?: bigint;
  budget_usd?: bigint;
  marketing_spend_inr?: bigint;

  india_net?: bigint;
  india_gross?: bigint;
  india_net_usd?: bigint;

  overseas_gross?: bigint;
  worldwide_gross?: bigint;
  worldwide_gross_inr?: bigint;

  opening_screens_india?: number;
  peak_screens_india?: number;

  imdb_rating?: number;
  audience_score?: number;
  critic_score?: number;

  verdict?: Verdict;
}

// ─── Add Movie Input ──────────────────────────────────────────────────────────
export interface AddMovieInput {
  title: string;
  title_slug: string;
  primary_language: string;
  release_date: string;
  release_format: ReleaseFormat;
  director?: string;
  lead_cast: string[];
  studio?: string;
  budget_inr?: bigint;
  india_net?: bigint;
  worldwide_gross?: bigint;
  verdict?: Verdict;
}

// ─── Daily Collection ─────────────────────────────────────────────────────────
export interface DailyCollection {
  id: bigint;
  movie_id: bigint;
  collection_date: string;
  day_number: number;
  release_phase?: ReleasePhase;

  india_net_daily?: bigint;
  india_gross_daily?: bigint;
  india_net_usd?: bigint;

  overseas_daily_usd?: bigint;
  worldwide_daily_usd?: bigint;

  india_net_running?: bigint;
  worldwide_running?: bigint;

  screen_count?: number;
  occupancy_pct?: number;
  footfalls?: number;

  day_on_day_change?: number;
  is_estimate: boolean;
}

// ─── Language Breakdown ───────────────────────────────────────────────────────
export interface LanguageBreakdown {
  id: bigint;
  movie_id: bigint;
  language: string;
  version_type: VersionType;

  screen_share_pct?: number;
  screen_count?: number;

  india_net?: bigint;
  india_gross?: bigint;
  india_net_usd?: bigint;
  overseas_gross_usd?: bigint;
  worldwide_gross_usd?: bigint;

  opening_day_net?: bigint;
  opening_weekend_net?: bigint;
  week_1_net?: bigint;

  avg_ticket_price?: number;
  footfalls?: number;
  occupancy_pct?: number;
}

// ─── Comparison Result ────────────────────────────────────────────────────────
export interface ComparisonResult {
  movie1: Movie;
  movie2: Movie;
  roi1: number;
  roi2: number;
  roi_diff: number;
  budget_diff: number;
  worldwide_diff: number;
  opening_weekend1: number;
  opening_weekend2: number;
}

// ─── Actor Film ───────────────────────────────────────────────────────────────
export interface ActorFilm {
  title: string;
  year: number;
  boxOffice: number; // in crores
  verdict: Verdict;
  role: string;
}

// ─── Actor Comparison ────────────────────────────────────────────────────────
export interface ActorComparison {
  actor1: string;
  actor2: string;
  careerRevenue1: number;
  careerRevenue2: number;
  filmographyCount1: number;
  filmographyCount2: number;
  avgRating1: number;
  avgRating2: number;
  topFilms1: ActorFilm[];
  topFilms2: ActorFilm[];
  winnerPerMetric: {
    careerRevenue: 1 | 2;
    filmographyCount: 1 | 2;
    avgRating: 1 | 2;
  };
}

// ─── Clash Pair ───────────────────────────────────────────────────────────────
export interface ClashPair {
  film1Id: bigint;
  film2Id: bigint;
  actor1Name: string;
  actor2Name: string;
  id: string; // stable key for list rendering
}
