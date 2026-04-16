import Types "../types/common";
import List "mo:core/List";
import Principal "mo:core/Principal";

module {

  func isAdmin(admins : List.List<Principal>, caller : Principal) : Bool {
    admins.find(func(a) { Principal.equal(a, caller) }) != null
  };

  public func add(
    collections : List.List<Types.DailyCollection>,
    movies : List.List<Types.Movie>,
    nextId : Nat,
    caller : Principal,
    admins : List.List<Principal>,
    input : Types.CollectionInput,
  ) : Types.Result<Types.DailyCollection, Text> {
    if (not isAdmin(admins, caller)) {
      return #err("Unauthorized: only admins can add collections");
    };
    // Validate movie exists
    let movieExists = movies.find(func(m) { m.id == input.movie_id }) != null;
    if (not movieExists) {
      return #err("Validation error: movie_id " # input.movie_id.toText() # " not found");
    };
    if (input.day_number < 1) {
      return #err("Validation error: day_number must be >= 1");
    };
    if (input.occupancy_pct < 0.0 or input.occupancy_pct > 100.0) {
      return #err("Validation error: occupancy_pct must be between 0 and 100");
    };
    if (input.india_net_daily < 0.0) {
      return #err("Validation error: india_net_daily must be >= 0");
    };
    if (input.worldwide_daily_usd < 0.0) {
      return #err("Validation error: worldwide_daily_usd must be >= 0");
    };

    let record : Types.DailyCollection = {
      id = nextId;
      movie_id = input.movie_id;
      collection_date = input.collection_date;
      day_number = input.day_number;
      india_net_daily = input.india_net_daily;
      worldwide_daily_usd = input.worldwide_daily_usd;
      screen_count = input.screen_count;
      occupancy_pct = input.occupancy_pct;
      shows_count = input.shows_count;
      is_estimate = input.is_estimate;
    };
    collections.add(record);
    #ok record
  };

  public func getByMovie(
    collections : List.List<Types.DailyCollection>,
    movies : List.List<Types.Movie>,
    movie_id : Nat,
    start_date : ?Text,
    end_date : ?Text,
  ) : Types.Result<[Types.DailyCollection], Text> {
    // Validate movie exists
    let movieExists = movies.find(func(m) { m.id == movie_id }) != null;
    if (not movieExists) {
      return #err("Movie ID " # movie_id.toText() # " not found");
    };

    let filtered = collections.filter(func(c) {
      if (c.movie_id != movie_id) return false;
      let afterStart = switch start_date {
        case null true;
        case (?sd) c.collection_date >= sd;
      };
      let beforeEnd = switch end_date {
        case null true;
        case (?ed) c.collection_date <= ed;
      };
      afterStart and beforeEnd
    });

    // Sort ascending by collection_date
    let sorted = filtered.sort(func(a, b) {
      if (a.collection_date < b.collection_date) #less
      else if (a.collection_date > b.collection_date) #greater
      else #equal
    });

    #ok(sorted.toArray())
  };
};
