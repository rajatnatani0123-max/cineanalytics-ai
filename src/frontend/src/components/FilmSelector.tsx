import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ChevronDown, Film, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useListMovies } from "../hooks/useMovies";
import type { Movie } from "../types";
import { formatINR } from "../utils/formatters";
import { VerdictBadge } from "./VerdictBadge";

interface FilmSelectorProps {
  value: bigint | undefined;
  onSelect: (id: bigint) => void;
  placeholder?: string;
  excludeId?: bigint;
  "data-ocid"?: string;
}

export function FilmSelector({
  value,
  onSelect,
  placeholder = "Select a film…",
  excludeId,
  "data-ocid": dataOcid,
}: FilmSelectorProps) {
  const { data: movies = [] } = useListMovies();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return movies.filter(
      (m) =>
        m.movie_id !== excludeId &&
        (q === "" ||
          m.title.toLowerCase().includes(q) ||
          m.director?.toLowerCase().includes(q)),
    );
  }, [movies, search, excludeId]);

  const selected: Movie | undefined = value
    ? movies.find((m) => m.movie_id === value)
    : undefined;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="w-full justify-between text-left h-auto py-2.5 px-3 border-border/60 hover:border-primary/40 transition-smooth"
          data-ocid={dataOcid}
          aria-expanded={open}
        >
          {selected ? (
            <div className="flex items-center gap-2 min-w-0">
              <Film className="w-3.5 h-3.5 text-primary shrink-0" />
              <span className="font-medium text-foreground text-sm truncate">
                {selected.title}
              </span>
              <span className="text-xs text-muted-foreground shrink-0">
                {selected.release_year}
              </span>
            </div>
          ) : (
            <span className="text-muted-foreground text-sm">{placeholder}</span>
          )}
          <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0 ml-2" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-72 p-0 bg-card border-border shadow-cinematic"
        align="start"
        data-ocid={dataOcid ? `${dataOcid}.popover` : undefined}
      >
        {/* Search */}
        <div className="p-2 border-b border-border/50">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search films…"
              className="pl-8 h-8 text-sm bg-background border-border/50 focus:border-primary/40"
              data-ocid={dataOcid ? `${dataOcid}.search_input` : undefined}
            />
          </div>
        </div>

        {/* List */}
        <div className="max-h-64 overflow-y-auto">
          {filtered.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground py-6">
              No films found
            </p>
          ) : (
            filtered.map((movie) => (
              <button
                key={String(movie.movie_id)}
                type="button"
                onClick={() => {
                  onSelect(movie.movie_id);
                  setOpen(false);
                  setSearch("");
                }}
                className={`w-full flex items-start gap-3 px-3 py-2.5 text-left hover:bg-muted/40 transition-smooth group ${
                  movie.movie_id === value ? "bg-primary/10" : ""
                }`}
                data-ocid={dataOcid ? `${dataOcid}.item` : undefined}
              >
                <Film className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0 group-hover:text-primary transition-colors" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground truncate">
                    {movie.title}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[11px] text-muted-foreground">
                      {movie.release_year}
                    </span>
                    <VerdictBadge verdict={movie.verdict} size="sm" />
                    <span className="text-[11px] text-india-nett font-mono ml-auto">
                      {formatINR(movie.india_net)}
                    </span>
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
