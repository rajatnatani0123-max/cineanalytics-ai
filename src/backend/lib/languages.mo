import Types "../types/common";
import List "mo:core/List";
import Principal "mo:core/Principal";

module {

  func isAdmin(admins : List.List<Principal>, caller : Principal) : Bool {
    admins.find(func(a) { Principal.equal(a, caller) }) != null
  };

  public func add(
    breakdowns : List.List<Types.LanguageBreakdown>,
    movies : List.List<Types.Movie>,
    nextId : Nat,
    caller : Principal,
    admins : List.List<Principal>,
    input : Types.LanguageBreakdownInput,
  ) : Types.Result<Types.LanguageBreakdown, Text> {
    if (not isAdmin(admins, caller)) {
      return #err("Unauthorized: only admins can add language breakdowns");
    };
    let movieExists = movies.find(func(m) { m.id == input.movie_id }) != null;
    if (not movieExists) {
      return #err("Validation error: movie_id " # input.movie_id.toText() # " not found");
    };
    if (input.language.size() == 0) {
      return #err("Validation error: language must not be empty");
    };
    if (input.screen_share_pct < 0.0 or input.screen_share_pct > 100.0) {
      return #err("Validation error: screen_share_pct must be between 0 and 100");
    };
    if (input.india_net < 0.0) {
      return #err("Validation error: india_net must be >= 0");
    };
    if (input.occupancy_pct < 0.0 or input.occupancy_pct > 100.0) {
      return #err("Validation error: occupancy_pct must be between 0 and 100");
    };

    let record : Types.LanguageBreakdown = {
      id = nextId;
      movie_id = input.movie_id;
      language = input.language;
      version_type = input.version_type;
      india_net = input.india_net;
      screen_share_pct = input.screen_share_pct;
      opening_day_net = input.opening_day_net;
      week_1_net = input.week_1_net;
      occupancy_pct = input.occupancy_pct;
    };
    breakdowns.add(record);
    #ok record
  };

  public func getByMovie(
    breakdowns : List.List<Types.LanguageBreakdown>,
    movies : List.List<Types.Movie>,
    movie_id : Nat,
  ) : Types.Result<[Types.LanguageBreakdown], Text> {
    let movieExists = movies.find(func(m) { m.id == movie_id }) != null;
    if (not movieExists) {
      return #err("Movie ID " # movie_id.toText() # " not found");
    };
    let result = breakdowns.filter(func(b) { b.movie_id == movie_id });
    #ok(result.toArray())
  };
};
