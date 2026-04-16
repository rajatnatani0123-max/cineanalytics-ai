import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Movie {
    id: bigint;
    worldwide_gross: number;
    title: string;
    is_holiday_release: boolean;
    release_date: string;
    imdb_rating: number;
    release_year: bigint;
    lead_cast: Array<string>;
    director: string;
    created_at: bigint;
    india_net: number;
    overseas_gross: number;
    verdict: Verdict;
    title_slug: string;
    budget_inr: number;
    audience_score: number;
    india_gross: number;
    primary_language: string;
}
export type Result_2 = {
    __kind__: "ok";
    ok: Array<DailyCollection>;
} | {
    __kind__: "err";
    err: string;
};
export interface MovieInput {
    worldwide_gross: number;
    title: string;
    is_holiday_release: boolean;
    release_date: string;
    imdb_rating: number;
    release_year: bigint;
    lead_cast: Array<string>;
    director: string;
    india_net: number;
    overseas_gross: number;
    verdict: Verdict;
    title_slug: string;
    budget_inr: number;
    audience_score: number;
    india_gross: number;
    primary_language: string;
}
export interface LanguageBreakdown {
    id: bigint;
    version_type: VersionType;
    opening_day_net: number;
    movie_id: bigint;
    india_net: number;
    language: string;
    screen_share_pct: number;
    occupancy_pct: number;
    week_1_net: number;
}
export type Result_5 = {
    __kind__: "ok";
    ok: DailyCollection;
} | {
    __kind__: "err";
    err: string;
};
export type Result_1 = {
    __kind__: "ok";
    ok: Array<LanguageBreakdown>;
} | {
    __kind__: "err";
    err: string;
};
export interface ComparisonResult {
    roi1: number;
    roi2: number;
    budget_diff: number;
    roi_diff: number;
    opening_weekend1: number;
    opening_weekend2: number;
    worldwide_diff: number;
    movie1: Movie;
    movie2: Movie;
}
export type Result_4 = {
    __kind__: "ok";
    ok: LanguageBreakdown;
} | {
    __kind__: "err";
    err: string;
};
export type Result = {
    __kind__: "ok";
    ok: Movie;
} | {
    __kind__: "err";
    err: string;
};
export type Result_3 = {
    __kind__: "ok";
    ok: ComparisonResult;
} | {
    __kind__: "err";
    err: string;
};
export interface LanguageBreakdownInput {
    version_type: VersionType;
    opening_day_net: number;
    movie_id: bigint;
    india_net: number;
    language: string;
    screen_share_pct: number;
    occupancy_pct: number;
    week_1_net: number;
}
export interface DailyCollection {
    id: bigint;
    shows_count: bigint;
    india_net_daily: number;
    worldwide_daily_usd: number;
    day_number: bigint;
    movie_id: bigint;
    collection_date: string;
    occupancy_pct: number;
    is_estimate: boolean;
    screen_count: bigint;
}
export interface CollectionInput {
    shows_count: bigint;
    india_net_daily: number;
    worldwide_daily_usd: number;
    day_number: bigint;
    movie_id: bigint;
    collection_date: string;
    occupancy_pct: number;
    is_estimate: boolean;
    screen_count: bigint;
}
export enum Verdict {
    HIT = "HIT",
    BELOW_AVERAGE = "BELOW_AVERAGE",
    BLOCKBUSTER = "BLOCKBUSTER",
    FLOP = "FLOP",
    DISASTER = "DISASTER",
    AVERAGE = "AVERAGE"
}
export enum VersionType {
    ORIGINAL = "ORIGINAL",
    DUBBED = "DUBBED",
    SUBTITLED = "SUBTITLED"
}
export interface backendInterface {
    add_collection(input: CollectionInput): Promise<Result_5>;
    add_language_breakdown(input: LanguageBreakdownInput): Promise<Result_4>;
    add_movie(input: MovieInput): Promise<Result>;
    compare_movies(id1: bigint, id2: bigint): Promise<Result_3>;
    get_admins(): Promise<Array<Principal>>;
    get_collections(movie_id: bigint, start_date: string | null, end_date: string | null): Promise<Result_2>;
    get_language_breakdown(movie_id: bigint): Promise<Result_1>;
    get_movie(id: bigint): Promise<Result>;
    list_movies(limit: bigint, offset: bigint, language: string | null, release_year: bigint | null, verdict: Verdict | null): Promise<Array<Movie>>;
    set_admin(principal: Principal): Promise<void>;
}
