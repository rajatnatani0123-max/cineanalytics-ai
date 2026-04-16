import type { backendInterface, Movie, Verdict, VersionType, Result, Result_1, Result_2, Result_3, Result_4, Result_5, ComparisonResult, LanguageBreakdown, DailyCollection, MovieInput, LanguageBreakdownInput, CollectionInput } from "../backend";
import type { Principal } from "@icp-sdk/core/principal";

const makeMovie = (id: bigint, title: string, verdict: string, indiaNet: number, overseasGross: number, slug: string, language: string = "Hindi"): Movie => ({
  id,
  title,
  title_slug: slug,
  verdict: verdict as unknown as Verdict,
  india_net: indiaNet,
  india_gross: indiaNet * 1.18,
  overseas_gross: overseasGross,
  worldwide_gross: indiaNet * 1.18 + overseasGross,
  budget_inr: indiaNet * 0.6,
  release_date: "2024-01-25",
  release_year: BigInt(2024),
  imdb_rating: 7.8,
  audience_score: 82,
  director: "Siddharth Anand",
  lead_cast: ["Shah Rukh Khan", "Deepika Padukone"],
  primary_language: language,
  is_holiday_release: true,
  created_at: BigInt(Date.now()),
});

const sampleMovies: Movie[] = [
  makeMovie(BigInt(1), "Jawan", "BLOCKBUSTER", 6420000000, 211000000, "jawan-2023"),
  makeMovie(BigInt(2), "Pathaan", "BLOCKBUSTER", 5430000000, 195000000, "pathaan-2023"),
  makeMovie(BigInt(3), "Animal", "HIT", 3320000000, 86000000, "animal-2023"),
  makeMovie(BigInt(4), "Dunki", "AVERAGE", 2420000000, 45000000, "dunki-2023"),
  makeMovie(BigInt(5), "Tiger 3", "HIT", 2640000000, 112000000, "tiger-3-2023"),
  makeMovie(BigInt(6), "Adipurush", "FLOP", 1320000000, 35000000, "adipurush-2023"),
  makeMovie(BigInt(7), "Bholaa", "BELOW_AVERAGE", 980000000, 12000000, "bholaa-2023"),
  makeMovie(BigInt(8), "Shehzada", "DISASTER", 450000000, 4200000, "shehzada-2023"),
  makeMovie(BigInt(9), "Salaar", "HIT", 2980000000, 87000000, "salaar-2023", "Telugu"),
  makeMovie(BigInt(10), "RRR", "BLOCKBUSTER", 7240000000, 240000000, "rrr-2022", "Telugu"),
  makeMovie(BigInt(11), "Kalki 2898 AD", "BLOCKBUSTER", 5100000000, 310000000, "kalki-2898-ad-2024", "Telugu"),
  makeMovie(BigInt(12), "Jailer", "HIT", 3600000000, 125000000, "jailer-2023", "Tamil"),
];

const sampleCollections: DailyCollection[] = Array.from({ length: 14 }, (_, i) => ({
  id: BigInt(i + 1),
  movie_id: BigInt(1),
  collection_date: `2024-01-${String(25 + i).padStart(2, "0")}`,
  day_number: BigInt(i + 1),
  india_net_daily: Math.max(50000000, 640000000 - i * 45000000 + Math.random() * 20000000),
  worldwide_daily_usd: Math.max(1000000, 8200000 - i * 500000),
  occupancy_pct: Math.max(25, 92 - i * 5),
  screen_count: BigInt(5000 - i * 100),
  shows_count: BigInt(22000 - i * 500),
  is_estimate: i > 7,
}));

const sampleLanguageBreakdown: LanguageBreakdown[] = [
  {
    id: BigInt(1),
    movie_id: BigInt(1),
    language: "Hindi",
    version_type: "ORIGINAL" as unknown as VersionType,
    india_net: 4100000000,
    screen_share_pct: 64,
    occupancy_pct: 82,
    opening_day_net: 640000000,
    week_1_net: 3200000000,
  },
  {
    id: BigInt(2),
    movie_id: BigInt(1),
    language: "Tamil",
    version_type: "DUBBED" as unknown as VersionType,
    india_net: 1280000000,
    screen_share_pct: 20,
    occupancy_pct: 74,
    opening_day_net: 195000000,
    week_1_net: 960000000,
  },
  {
    id: BigInt(3),
    movie_id: BigInt(1),
    language: "Telugu",
    version_type: "DUBBED" as unknown as VersionType,
    india_net: 1040000000,
    screen_share_pct: 16,
    occupancy_pct: 68,
    opening_day_net: 162000000,
    week_1_net: 780000000,
  },
];

export const mockBackend: backendInterface = {
  add_movie: async (_input: MovieInput): Promise<Result> => ({
    __kind__: "ok",
    ok: makeMovie(BigInt(99), _input.title, _input.verdict as unknown as string, _input.india_net, _input.overseas_gross, _input.title_slug),
  }),

  get_movie: async (id: bigint): Promise<Result> => {
    const movie = sampleMovies.find((m) => m.id === id);
    if (movie) return { __kind__: "ok", ok: movie };
    return { __kind__: "err", err: "Movie not found" };
  },

  list_movies: async (limit: bigint, offset: bigint, _language: string | null, _year: bigint | null, _verdict: Verdict | null): Promise<Movie[]> => {
    let filtered = sampleMovies;
    if (_language) filtered = filtered.filter((m) => m.primary_language === _language);
    if (_verdict) filtered = filtered.filter((m) => m.verdict === _verdict);
    const start = Number(offset);
    const end = start + Number(limit);
    return filtered.slice(start, end);
  },

  get_collections: async (movie_id: bigint, _start: string | null, _end: string | null): Promise<Result_2> => ({
    __kind__: "ok",
    ok: sampleCollections.map((c) => ({ ...c, movie_id })),
  }),

  get_language_breakdown: async (_movie_id: bigint): Promise<Result_1> => ({
    __kind__: "ok",
    ok: sampleLanguageBreakdown,
  }),

  compare_movies: async (id1: bigint, id2: bigint): Promise<Result_3> => {
    const m1 = sampleMovies.find((m) => m.id === id1) ?? sampleMovies[0];
    const m2 = sampleMovies.find((m) => m.id === id2) ?? sampleMovies[1];
    const comparison: ComparisonResult = {
      movie1: m1,
      movie2: m2,
      roi1: ((m1.worldwide_gross - m1.budget_inr) / m1.budget_inr) * 100,
      roi2: ((m2.worldwide_gross - m2.budget_inr) / m2.budget_inr) * 100,
      roi_diff: (((m1.worldwide_gross - m1.budget_inr) / m1.budget_inr) - ((m2.worldwide_gross - m2.budget_inr) / m2.budget_inr)) * 100,
      budget_diff: m1.budget_inr - m2.budget_inr,
      opening_weekend1: m1.india_net * 0.35,
      opening_weekend2: m2.india_net * 0.35,
      worldwide_diff: m1.worldwide_gross - m2.worldwide_gross,
    };
    return { __kind__: "ok", ok: comparison };
  },

  add_collection: async (input: CollectionInput): Promise<Result_5> => ({
    __kind__: "ok",
    ok: { ...input, id: BigInt(999) },
  }),

  add_language_breakdown: async (input: LanguageBreakdownInput): Promise<Result_4> => ({
    __kind__: "ok",
    ok: { ...input, id: BigInt(999) },
  }),

  get_admins: async (): Promise<Array<Principal>> => [],

  set_admin: async (_principal: Principal): Promise<void> => undefined,
};
