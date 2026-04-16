module {
  public type Result<T, E> = { #ok : T; #err : E };
  // ── Enums ──────────────────────────────────────────────────────────────────

  public type Verdict = {
    #BLOCKBUSTER;
    #HIT;
    #AVERAGE;
    #BELOW_AVERAGE;
    #FLOP;
    #DISASTER;
  };

  public type VersionType = {
    #ORIGINAL;
    #DUBBED;
    #SUBTITLED;
  };

  // ── Core entity types ──────────────────────────────────────────────────────

  public type Movie = {
    id : Nat;
    title : Text;
    title_slug : Text;
    primary_language : Text;
    release_date : Text;
    release_year : Nat;
    budget_inr : Float;
    india_net : Float;
    india_gross : Float;
    overseas_gross : Float;
    worldwide_gross : Float;
    verdict : Verdict;
    imdb_rating : Float;
    audience_score : Float;
    lead_cast : [Text];
    director : Text;
    is_holiday_release : Bool;
    created_at : Int;
  };

  public type DailyCollection = {
    id : Nat;
    movie_id : Nat;
    collection_date : Text;
    day_number : Nat;
    india_net_daily : Float;
    worldwide_daily_usd : Float;
    screen_count : Nat;
    occupancy_pct : Float;
    shows_count : Nat;
    is_estimate : Bool;
  };

  public type LanguageBreakdown = {
    id : Nat;
    movie_id : Nat;
    language : Text;
    version_type : VersionType;
    india_net : Float;
    screen_share_pct : Float;
    opening_day_net : Float;
    week_1_net : Float;
    occupancy_pct : Float;
  };

  public type ComparisonResult = {
    movie1 : Movie;
    movie2 : Movie;
    roi1 : Float;
    roi2 : Float;
    roi_diff : Float;
    budget_diff : Float;
    worldwide_diff : Float;
    opening_weekend1 : Float;
    opening_weekend2 : Float;
  };

  // ── Mutable counter state ──────────────────────────────────────────────────

  public type Counters = {
    var nextMovieId : Nat;
    var nextCollectionId : Nat;
    var nextBreakdownId : Nat;
  };

  // ── Input types ────────────────────────────────────────────────────────────

  public type MovieInput = {
    title : Text;
    title_slug : Text;
    primary_language : Text;
    release_date : Text;
    release_year : Nat;
    budget_inr : Float;
    india_net : Float;
    india_gross : Float;
    overseas_gross : Float;
    worldwide_gross : Float;
    verdict : Verdict;
    imdb_rating : Float;
    audience_score : Float;
    lead_cast : [Text];
    director : Text;
    is_holiday_release : Bool;
  };

  public type CollectionInput = {
    movie_id : Nat;
    collection_date : Text;
    day_number : Nat;
    india_net_daily : Float;
    worldwide_daily_usd : Float;
    screen_count : Nat;
    occupancy_pct : Float;
    shows_count : Nat;
    is_estimate : Bool;
  };

  public type LanguageBreakdownInput = {
    movie_id : Nat;
    language : Text;
    version_type : VersionType;
    india_net : Float;
    screen_share_pct : Float;
    opening_day_net : Float;
    week_1_net : Float;
    occupancy_pct : Float;
  };
};
