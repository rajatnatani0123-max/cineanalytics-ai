import Types "../types/common";
import MovieLib "../lib/movies";
import CollectionLib "../lib/collections";
import LanguageLib "../lib/languages";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

mixin (
  movies : List.List<Types.Movie>,
  collections : List.List<Types.DailyCollection>,
  breakdowns : List.List<Types.LanguageBreakdown>,
  admins : List.List<Principal>,
  counters : Types.Counters,
) {

  // ── Admin management ───────────────────────────────────────────────────────

  public shared ({ caller }) func set_admin(principal : Principal) : async () {
    // First caller auto-becomes admin; subsequent calls require existing admin
    if (admins.size() == 0 or admins.find(func(a) { Principal.equal(a, caller) }) != null) {
      if (admins.find(func(a) { Principal.equal(a, principal) }) == null) {
        admins.add(principal);
      };
    };
  };

  public query func get_admins() : async [Principal] {
    admins.toArray()
  };

  // ── Movies ────────────────────────────────────────────────────────────────

  public shared ({ caller }) func add_movie(input : Types.MovieInput) : async Types.Result<Types.Movie, Text> {
    let id = counters.nextMovieId;
    // Need mutable created_at — build movie directly with Time.now()
    if (admins.find(func(a) { Principal.equal(a, caller) }) == null) {
      return #err("Unauthorized: only admins can add movies");
    };
    if (input.title.size() == 0) {
      return #err("Validation error: title must not be empty");
    };
    if (input.budget_inr < 0.0) {
      return #err("Validation error: budget_inr must be >= 0");
    };
    if (input.india_net < 0.0) {
      return #err("Validation error: india_net must be >= 0");
    };
    if (input.india_gross < 0.0) {
      return #err("Validation error: india_gross must be >= 0");
    };
    if (input.overseas_gross < 0.0) {
      return #err("Validation error: overseas_gross must be >= 0");
    };
    if (input.worldwide_gross < 0.0) {
      return #err("Validation error: worldwide_gross must be >= 0");
    };
    if (input.imdb_rating < 0.0 or input.imdb_rating > 10.0) {
      return #err("Validation error: imdb_rating must be between 0 and 10");
    };
    if (input.audience_score < 0.0 or input.audience_score > 100.0) {
      return #err("Validation error: audience_score must be between 0 and 100");
    };

    let slug = if (input.title_slug.size() > 0) {
      input.title_slug
    } else {
      MovieLib.slugify(input.title)
    };

    let movie : Types.Movie = {
      id;
      title = input.title;
      title_slug = slug;
      primary_language = input.primary_language;
      release_date = input.release_date;
      release_year = input.release_year;
      budget_inr = input.budget_inr;
      india_net = input.india_net;
      india_gross = input.india_gross;
      overseas_gross = input.overseas_gross;
      worldwide_gross = input.worldwide_gross;
      verdict = input.verdict;
      imdb_rating = input.imdb_rating;
      audience_score = input.audience_score;
      lead_cast = input.lead_cast;
      director = input.director;
      is_holiday_release = input.is_holiday_release;
      created_at = Time.now();
    };
    movies.add(movie);
    counters.nextMovieId += 1;
    #ok movie
  };

  public query func get_movie(id : Nat) : async Types.Result<Types.Movie, Text> {
    MovieLib.get(movies, id)
  };

  public query func list_movies(
    limit : Nat,
    offset : Nat,
    language : ?Text,
    release_year : ?Nat,
    verdict : ?Types.Verdict,
  ) : async [Types.Movie] {
    MovieLib.list(movies, limit, offset, language, release_year, verdict)
  };

  public query func compare_movies(id1 : Nat, id2 : Nat) : async Types.Result<Types.ComparisonResult, Text> {
    MovieLib.compare(movies, collections, id1, id2)
  };

  // ── Collections ──────────────────────────────────────────────────────────

  public query func get_collections(
    movie_id : Nat,
    start_date : ?Text,
    end_date : ?Text,
  ) : async Types.Result<[Types.DailyCollection], Text> {
    CollectionLib.getByMovie(collections, movies, movie_id, start_date, end_date)
  };

  public shared ({ caller }) func add_collection(input : Types.CollectionInput) : async Types.Result<Types.DailyCollection, Text> {
    let result = CollectionLib.add(collections, movies, counters.nextCollectionId, caller, admins, input);
    switch result {
      case (#ok _) { counters.nextCollectionId += 1 };
      case _ {};
    };
    result
  };

  // ── Language breakdown ────────────────────────────────────────────────────

  public query func get_language_breakdown(movie_id : Nat) : async Types.Result<[Types.LanguageBreakdown], Text> {
    LanguageLib.getByMovie(breakdowns, movies, movie_id)
  };

  public shared ({ caller }) func add_language_breakdown(input : Types.LanguageBreakdownInput) : async Types.Result<Types.LanguageBreakdown, Text> {
    let result = LanguageLib.add(breakdowns, movies, counters.nextBreakdownId, caller, admins, input);
    switch result {
      case (#ok _) { counters.nextBreakdownId += 1 };
      case _ {};
    };
    result
  };
};
