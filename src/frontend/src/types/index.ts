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
  release_date: string; // ISO date string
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

  // Budget / financials (INR)
  budget_inr?: bigint;
  budget_usd?: bigint;
  marketing_spend_inr?: bigint;

  // India box office
  india_net?: bigint;
  india_gross?: bigint;
  india_net_usd?: bigint;

  // Overseas / worldwide
  overseas_gross?: bigint;
  worldwide_gross?: bigint;
  worldwide_gross_inr?: bigint;

  // Screens
  opening_screens_india?: number;
  peak_screens_india?: number;

  // Ratings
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
// Matches backend compare_movies return shape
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
