import Types "types/common";
import MoviesApi "mixins/movies-api";
import List "mo:core/List";
import Time "mo:core/Time";

actor {
  let movies = List.empty<Types.Movie>();
  let collections = List.empty<Types.DailyCollection>();
  let breakdowns = List.empty<Types.LanguageBreakdown>();
  let admins = List.empty<Principal>();
  let counters : Types.Counters = {
    var nextMovieId = 1;
    var nextCollectionId = 1;
    var nextBreakdownId = 1;
  };

  // ── Seed data ──────────────────────────────────────────────────────────────

  type SeedMovie = {
    title : Text;
    slug : Text;
    language : Text;
    release_date : Text;
    release_year : Nat;
    budget_inr : Float;
    india_net : Float;
    india_gross : Float;
    overseas_gross : Float;
    worldwide_gross : Float;
    verdict : Types.Verdict;
    imdb_rating : Float;
    audience_score : Float;
    cast : [Text];
    director : Text;
    is_holiday : Bool;
  };

  let seedMovies : [SeedMovie] = [
    {
      title = "Pathaan";
      slug = "pathaan-2023";
      language = "Hindi";
      release_date = "2023-01-25";
      release_year = 2023;
      budget_inr = 2500000000.0;
      india_net = 5430000000.0;
      india_gross = 6400000000.0;
      overseas_gross = 250000000.0;
      worldwide_gross = 10500000000.0;
      verdict = #BLOCKBUSTER;
      imdb_rating = 5.9;
      audience_score = 88.0;
      cast = ["Shah Rukh Khan", "Deepika Padukone", "John Abraham"];
      director = "Siddharth Anand";
      is_holiday = true;
    },
    {
      title = "Jawan";
      slug = "jawan-2023";
      language = "Hindi";
      release_date = "2023-09-07";
      release_year = 2023;
      budget_inr = 3000000000.0;
      india_net = 6400000000.0;
      india_gross = 7500000000.0;
      overseas_gross = 280000000.0;
      worldwide_gross = 11500000000.0;
      verdict = #BLOCKBUSTER;
      imdb_rating = 6.5;
      audience_score = 91.0;
      cast = ["Shah Rukh Khan", "Nayanthara", "Vijay Sethupathi"];
      director = "Atlee Kumar";
      is_holiday = false;
    },
    {
      title = "Animal";
      slug = "animal-2023";
      language = "Hindi";
      release_date = "2023-12-01";
      release_year = 2023;
      budget_inr = 1000000000.0;
      india_net = 5530000000.0;
      india_gross = 6500000000.0;
      overseas_gross = 180000000.0;
      worldwide_gross = 9000000000.0;
      verdict = #BLOCKBUSTER;
      imdb_rating = 6.7;
      audience_score = 86.0;
      cast = ["Ranbir Kapoor", "Rashmika Mandanna", "Anil Kapoor"];
      director = "Sandeep Reddy Vanga";
      is_holiday = false;
    },
    {
      title = "Dunki";
      slug = "dunki-2023";
      language = "Hindi";
      release_date = "2023-12-21";
      release_year = 2023;
      budget_inr = 1500000000.0;
      india_net = 2300000000.0;
      india_gross = 2700000000.0;
      overseas_gross = 120000000.0;
      worldwide_gross = 4000000000.0;
      verdict = #HIT;
      imdb_rating = 7.0;
      audience_score = 82.0;
      cast = ["Shah Rukh Khan", "Taapsee Pannu", "Boman Irani"];
      director = "Rajkumar Hirani";
      is_holiday = false;
    },
    {
      title = "Tiger 3";
      slug = "tiger-3-2023";
      language = "Hindi";
      release_date = "2023-11-12";
      release_year = 2023;
      budget_inr = 3000000000.0;
      india_net = 2640000000.0;
      india_gross = 3100000000.0;
      overseas_gross = 140000000.0;
      worldwide_gross = 4600000000.0;
      verdict = #AVERAGE;
      imdb_rating = 5.5;
      audience_score = 74.0;
      cast = ["Salman Khan", "Katrina Kaif", "Emraan Hashmi"];
      director = "Maneesh Sharma";
      is_holiday = true;
    },
  ];

  // Daily collection seed data per movie (10 days each)
  // Format: (movie_id, day, india_net_cr, worldwide_usd_m, screens, occupancy, shows)
  // india_net in INR (crores * 10^7), worldwide in USD millions * 10^6
  type SeedCollection = {
    movie_id : Nat;
    day : Nat;
    date : Text;
    india_net : Float;
    worldwide_usd : Float;
    screens : Nat;
    occupancy : Float;
    shows : Nat;
  };

  let seedCollections : [SeedCollection] = [
    // Pathaan (id=1) - Jan 25 2023
    { movie_id = 1; day = 1; date = "2023-01-25"; india_net = 550000000.0; worldwide_usd = 12000000.0; screens = 5000; occupancy = 95.0; shows = 15000 },
    { movie_id = 1; day = 2; date = "2023-01-26"; india_net = 680000000.0; worldwide_usd = 14000000.0; screens = 5100; occupancy = 98.0; shows = 16000 },
    { movie_id = 1; day = 3; date = "2023-01-27"; india_net = 460000000.0; worldwide_usd = 10000000.0; screens = 5100; occupancy = 90.0; shows = 15500 },
    { movie_id = 1; day = 4; date = "2023-01-28"; india_net = 330000000.0; worldwide_usd = 7000000.0; screens = 4900; occupancy = 80.0; shows = 14000 },
    { movie_id = 1; day = 5; date = "2023-01-29"; india_net = 320000000.0; worldwide_usd = 6800000.0; screens = 4900; occupancy = 78.0; shows = 14000 },
    { movie_id = 1; day = 6; date = "2023-01-30"; india_net = 280000000.0; worldwide_usd = 6000000.0; screens = 4800; occupancy = 72.0; shows = 13500 },
    { movie_id = 1; day = 7; date = "2023-01-31"; india_net = 260000000.0; worldwide_usd = 5500000.0; screens = 4700; occupancy = 68.0; shows = 13000 },
    { movie_id = 1; day = 8; date = "2023-02-01"; india_net = 200000000.0; worldwide_usd = 4200000.0; screens = 4500; occupancy = 60.0; shows = 12000 },
    { movie_id = 1; day = 9; date = "2023-02-02"; india_net = 180000000.0; worldwide_usd = 3800000.0; screens = 4400; occupancy = 56.0; shows = 11800 },
    { movie_id = 1; day = 10; date = "2023-02-03"; india_net = 160000000.0; worldwide_usd = 3400000.0; screens = 4300; occupancy = 52.0; shows = 11500 },
    // Jawan (id=2) - Sep 7 2023
    { movie_id = 2; day = 1; date = "2023-09-07"; india_net = 650000000.0; worldwide_usd = 14500000.0; screens = 5500; occupancy = 97.0; shows = 16500 },
    { movie_id = 2; day = 2; date = "2023-09-08"; india_net = 590000000.0; worldwide_usd = 12800000.0; screens = 5600; occupancy = 95.0; shows = 17000 },
    { movie_id = 2; day = 3; date = "2023-09-09"; india_net = 510000000.0; worldwide_usd = 11000000.0; screens = 5600; occupancy = 91.0; shows = 16800 },
    { movie_id = 2; day = 4; date = "2023-09-10"; india_net = 380000000.0; worldwide_usd = 8000000.0; screens = 5400; occupancy = 82.0; shows = 15000 },
    { movie_id = 2; day = 5; date = "2023-09-11"; india_net = 350000000.0; worldwide_usd = 7500000.0; screens = 5200; occupancy = 79.0; shows = 14500 },
    { movie_id = 2; day = 6; date = "2023-09-12"; india_net = 310000000.0; worldwide_usd = 6500000.0; screens = 5000; occupancy = 74.0; shows = 14000 },
    { movie_id = 2; day = 7; date = "2023-09-13"; india_net = 290000000.0; worldwide_usd = 6200000.0; screens = 4900; occupancy = 70.0; shows = 13800 },
    { movie_id = 2; day = 8; date = "2023-09-14"; india_net = 240000000.0; worldwide_usd = 5000000.0; screens = 4700; occupancy = 64.0; shows = 13000 },
    { movie_id = 2; day = 9; date = "2023-09-15"; india_net = 220000000.0; worldwide_usd = 4600000.0; screens = 4600; occupancy = 60.0; shows = 12500 },
    { movie_id = 2; day = 10; date = "2023-09-16"; india_net = 200000000.0; worldwide_usd = 4200000.0; screens = 4500; occupancy = 57.0; shows = 12000 },
    // Animal (id=3) - Dec 1 2023
    { movie_id = 3; day = 1; date = "2023-12-01"; india_net = 600000000.0; worldwide_usd = 13000000.0; screens = 4800; occupancy = 96.0; shows = 14400 },
    { movie_id = 3; day = 2; date = "2023-12-02"; india_net = 540000000.0; worldwide_usd = 11500000.0; screens = 4900; occupancy = 93.0; shows = 14700 },
    { movie_id = 3; day = 3; date = "2023-12-03"; india_net = 430000000.0; worldwide_usd = 9200000.0; screens = 4900; occupancy = 88.0; shows = 14700 },
    { movie_id = 3; day = 4; date = "2023-12-04"; india_net = 320000000.0; worldwide_usd = 6800000.0; screens = 4600; occupancy = 76.0; shows = 13800 },
    { movie_id = 3; day = 5; date = "2023-12-05"; india_net = 300000000.0; worldwide_usd = 6400000.0; screens = 4500; occupancy = 73.0; shows = 13500 },
    { movie_id = 3; day = 6; date = "2023-12-06"; india_net = 270000000.0; worldwide_usd = 5700000.0; screens = 4400; occupancy = 68.0; shows = 13200 },
    { movie_id = 3; day = 7; date = "2023-12-07"; india_net = 250000000.0; worldwide_usd = 5300000.0; screens = 4300; occupancy = 65.0; shows = 12900 },
    { movie_id = 3; day = 8; date = "2023-12-08"; india_net = 210000000.0; worldwide_usd = 4500000.0; screens = 4200; occupancy = 60.0; shows = 12600 },
    { movie_id = 3; day = 9; date = "2023-12-09"; india_net = 195000000.0; worldwide_usd = 4200000.0; screens = 4100; occupancy = 57.0; shows = 12300 },
    { movie_id = 3; day = 10; date = "2023-12-10"; india_net = 180000000.0; worldwide_usd = 3800000.0; screens = 4000; occupancy = 54.0; shows = 12000 },
    // Dunki (id=4) - Dec 21 2023
    { movie_id = 4; day = 1; date = "2023-12-21"; india_net = 300000000.0; worldwide_usd = 6500000.0; screens = 4200; occupancy = 82.0; shows = 12600 },
    { movie_id = 4; day = 2; date = "2023-12-22"; india_net = 260000000.0; worldwide_usd = 5600000.0; screens = 4300; occupancy = 78.0; shows = 12900 },
    { movie_id = 4; day = 3; date = "2023-12-23"; india_net = 220000000.0; worldwide_usd = 4700000.0; screens = 4300; occupancy = 74.0; shows = 12900 },
    { movie_id = 4; day = 4; date = "2023-12-24"; india_net = 200000000.0; worldwide_usd = 4300000.0; screens = 4100; occupancy = 70.0; shows = 12300 },
    { movie_id = 4; day = 5; date = "2023-12-25"; india_net = 280000000.0; worldwide_usd = 6000000.0; screens = 4200; occupancy = 85.0; shows = 12600 },
    { movie_id = 4; day = 6; date = "2023-12-26"; india_net = 180000000.0; worldwide_usd = 3900000.0; screens = 3900; occupancy = 65.0; shows = 11700 },
    { movie_id = 4; day = 7; date = "2023-12-27"; india_net = 160000000.0; worldwide_usd = 3500000.0; screens = 3800; occupancy = 62.0; shows = 11400 },
    { movie_id = 4; day = 8; date = "2023-12-28"; india_net = 140000000.0; worldwide_usd = 3000000.0; screens = 3700; occupancy = 58.0; shows = 11100 },
    { movie_id = 4; day = 9; date = "2023-12-29"; india_net = 130000000.0; worldwide_usd = 2800000.0; screens = 3600; occupancy = 55.0; shows = 10800 },
    { movie_id = 4; day = 10; date = "2023-12-30"; india_net = 120000000.0; worldwide_usd = 2600000.0; screens = 3500; occupancy = 52.0; shows = 10500 },
    // Tiger 3 (id=5) - Nov 12 2023
    { movie_id = 5; day = 1; date = "2023-11-12"; india_net = 440000000.0; worldwide_usd = 9500000.0; screens = 5000; occupancy = 90.0; shows = 15000 },
    { movie_id = 5; day = 2; date = "2023-11-13"; india_net = 380000000.0; worldwide_usd = 8200000.0; screens = 5100; occupancy = 85.0; shows = 15300 },
    { movie_id = 5; day = 3; date = "2023-11-14"; india_net = 330000000.0; worldwide_usd = 7100000.0; screens = 5100; occupancy = 80.0; shows = 15300 },
    { movie_id = 5; day = 4; date = "2023-11-15"; india_net = 240000000.0; worldwide_usd = 5100000.0; screens = 4800; occupancy = 68.0; shows = 14400 },
    { movie_id = 5; day = 5; date = "2023-11-16"; india_net = 220000000.0; worldwide_usd = 4700000.0; screens = 4700; occupancy = 64.0; shows = 14100 },
    { movie_id = 5; day = 6; date = "2023-11-17"; india_net = 195000000.0; worldwide_usd = 4200000.0; screens = 4600; occupancy = 60.0; shows = 13800 },
    { movie_id = 5; day = 7; date = "2023-11-18"; india_net = 170000000.0; worldwide_usd = 3700000.0; screens = 4500; occupancy = 56.0; shows = 13500 },
    { movie_id = 5; day = 8; date = "2023-11-19"; india_net = 150000000.0; worldwide_usd = 3200000.0; screens = 4300; occupancy = 52.0; shows = 12900 },
    { movie_id = 5; day = 9; date = "2023-11-20"; india_net = 135000000.0; worldwide_usd = 2900000.0; screens = 4200; occupancy = 48.0; shows = 12600 },
    { movie_id = 5; day = 10; date = "2023-11-21"; india_net = 120000000.0; worldwide_usd = 2600000.0; screens = 4100; occupancy = 45.0; shows = 12300 },
  ];

  // Seed movies
  for (s in seedMovies.values()) {
    let movie : Types.Movie = {
      id = counters.nextMovieId;
      title = s.title;
      title_slug = s.slug;
      primary_language = s.language;
      release_date = s.release_date;
      release_year = s.release_year;
      budget_inr = s.budget_inr;
      india_net = s.india_net;
      india_gross = s.india_gross;
      overseas_gross = s.overseas_gross;
      worldwide_gross = s.worldwide_gross;
      verdict = s.verdict;
      imdb_rating = s.imdb_rating;
      audience_score = s.audience_score;
      lead_cast = s.cast;
      director = s.director;
      is_holiday_release = s.is_holiday;
      created_at = 0;
    };
    movies.add(movie);
    counters.nextMovieId += 1;
  };

  // Seed collections
  for (sc in seedCollections.values()) {
    let col : Types.DailyCollection = {
      id = counters.nextCollectionId;
      movie_id = sc.movie_id;
      collection_date = sc.date;
      day_number = sc.day;
      india_net_daily = sc.india_net;
      worldwide_daily_usd = sc.worldwide_usd;
      screen_count = sc.screens;
      occupancy_pct = sc.occupancy;
      shows_count = sc.shows;
      is_estimate = false;
    };
    collections.add(col);
    counters.nextCollectionId += 1;
  };

  include MoviesApi(movies, collections, breakdowns, admins, counters);
};
