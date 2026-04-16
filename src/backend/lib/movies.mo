import Types "../types/common";
import List "mo:core/List";
import Text "mo:core/Text";
import Principal "mo:core/Principal";

module {

  // ── Helpers ────────────────────────────────────────────────────────────────

  func isAdmin(admins : List.List<Principal>, caller : Principal) : Bool {
    admins.find(func(a) { Principal.equal(a, caller) }) != null
  };

  public func slugify(title : Text) : Text {
    let lower = title.toLower();
    // Replace spaces and special chars with hyphens
    var result = "";
    for (c in lower.toIter()) {
      let ch = Text.fromChar(c);
      if (c >= 'a' and c <= 'z') {
        result := result # ch;
      } else if (c >= '0' and c <= '9') {
        result := result # ch;
      } else if (c == ' ' or c == '-' or c == '_') {
        if (result.size() > 0 and not result.endsWith(#text "-")) {
          result := result # "-";
        };
      };
    };
    // strip trailing hyphen
    switch (result.stripEnd(#text "-")) {
      case (?s) s;
      case null result;
    };
  };



  // ── Public functions ───────────────────────────────────────────────────────

  public func add(
    movies : List.List<Types.Movie>,
    nextId : Nat,
    caller : Principal,
    admins : List.List<Principal>,
    input : Types.MovieInput,
  ) : Types.Result<Types.Movie, Text> {
    if (not isAdmin(admins, caller)) {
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
      slugify(input.title)
    };

    let movie : Types.Movie = {
      id = nextId;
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
      created_at = 0; // caller sets via Time.now() in mixin
    };
    movies.add(movie);
    #ok movie
  };

  public func get(
    movies : List.List<Types.Movie>,
    id : Nat,
  ) : Types.Result<Types.Movie, Text> {
    switch (movies.find(func(m) { m.id == id })) {
      case (?movie) #ok movie;
      case null #err("Movie ID " # id.toText() # " not found");
    };
  };

  public func list(
    movies : List.List<Types.Movie>,
    limit : Nat,
    offset : Nat,
    language : ?Text,
    release_year : ?Nat,
    verdict : ?Types.Verdict,
  ) : [Types.Movie] {
    // Filter
    let filtered = movies.filter(func(m) {
      let langOk = switch language {
        case null true;
        case (?l) m.primary_language == l;
      };
      let yearOk = switch release_year {
        case null true;
        case (?y) m.release_year == y;
      };
      let verdictOk = switch verdict {
        case null true;
        case (?v) m.verdict == v;
      };
      langOk and yearOk and verdictOk
    });

    // Sort by release_year descending then by id descending
    let sorted = filtered.sort(func(a, b) {
      if (a.release_year > b.release_year) #less
      else if (a.release_year < b.release_year) #greater
      else if (a.id > b.id) #less
      else if (a.id < b.id) #greater
      else #equal
    });

    // Paginate
    let total = sorted.size();
    if (offset >= total) return [];
    let end = if (offset + limit > total) total else offset + limit;
    sorted.sliceToArray(offset, end)
  };

  public func openingWeekend(
    collections : List.List<Types.DailyCollection>,
    movie_id : Nat,
  ) : Float {
    collections.foldLeft<Float, Types.DailyCollection>(
      0.0,
      func(acc, c) {
        if (c.movie_id == movie_id and c.day_number >= 1 and c.day_number <= 3) {
          acc + c.india_net_daily
        } else {
          acc
        }
      },
    )
  };

  public func roi(movie : Types.Movie) : Float {
    if (movie.budget_inr == 0.0) return 0.0;
    (movie.worldwide_gross - movie.budget_inr) / movie.budget_inr * 100.0
  };

  public func compare(
    movies : List.List<Types.Movie>,
    collections : List.List<Types.DailyCollection>,
    id1 : Nat,
    id2 : Nat,
  ) : Types.Result<Types.ComparisonResult, Text> {
    let m1 = switch (get(movies, id1)) {
      case (#err e) return #err e;
      case (#ok m) m;
    };
    let m2 = switch (get(movies, id2)) {
      case (#err e) return #err e;
      case (#ok m) m;
    };

    let r1 = roi(m1);
    let r2 = roi(m2);
    let ow1 = openingWeekend(collections, id1);
    let ow2 = openingWeekend(collections, id2);

    #ok {
      movie1 = m1;
      movie2 = m2;
      roi1 = r1;
      roi2 = r2;
      roi_diff = r1 - r2;
      budget_diff = m1.budget_inr - m2.budget_inr;
      worldwide_diff = m1.worldwide_gross - m2.worldwide_gross;
      opening_weekend1 = ow1;
      opening_weekend2 = ow2;
    }
  };
};
