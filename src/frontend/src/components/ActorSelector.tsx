import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ChevronDown, User } from "lucide-react";
import { useState } from "react";
import { SAMPLE_ACTORS } from "../hooks/useMovies";

interface ActorSelectorProps {
  value: string;
  onSelect: (name: string) => void;
  placeholder?: string;
  excludeName?: string;
  "data-ocid"?: string;
}

export function ActorSelector({
  value,
  onSelect,
  placeholder = "Select an actor…",
  excludeName,
  "data-ocid": dataOcid,
}: ActorSelectorProps) {
  const [open, setOpen] = useState(false);

  const actors = SAMPLE_ACTORS.filter((a) => a.name !== excludeName);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="w-full justify-between text-left h-auto py-2.5 px-3 border-border/60 hover:border-primary/40 transition-smooth"
          data-ocid={dataOcid}
          aria-expanded={open}
        >
          {value ? (
            <div className="flex items-center gap-2">
              <User className="w-3.5 h-3.5 text-primary shrink-0" />
              <span className="font-medium text-foreground text-sm">
                {value}
              </span>
            </div>
          ) : (
            <span className="text-muted-foreground text-sm">{placeholder}</span>
          )}
          <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0 ml-2" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-60 p-1 bg-card border-border shadow-cinematic"
        align="start"
        data-ocid={dataOcid ? `${dataOcid}.popover` : undefined}
      >
        {actors.map((actor) => (
          <button
            key={actor.name}
            type="button"
            onClick={() => {
              onSelect(actor.name);
              setOpen(false);
            }}
            className={`w-full flex items-start gap-3 px-3 py-2.5 rounded-md text-left hover:bg-muted/40 transition-smooth group ${
              actor.name === value ? "bg-primary/10" : ""
            }`}
            data-ocid={dataOcid ? `${dataOcid}.item` : undefined}
          >
            <User className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0 group-hover:text-primary transition-colors" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground">
                {actor.name}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {actor.filmographyCount} films · ₹
                {(actor.careerRevenue / 100).toFixed(0)}B career
              </p>
            </div>
          </button>
        ))}
      </PopoverContent>
    </Popover>
  );
}
