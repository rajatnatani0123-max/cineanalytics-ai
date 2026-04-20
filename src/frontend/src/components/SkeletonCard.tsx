import { Skeleton } from "@/components/ui/skeleton";

export function SkeletonCard() {
  return (
    <div
      className="surface-elevated rounded-xl overflow-hidden animate-pulse"
      data-ocid="clash.skeleton_card"
    >
      {/* Split header */}
      <div className="grid grid-cols-2 divide-x divide-border">
        <div className="p-4 space-y-2">
          <Skeleton className="h-3 w-16 bg-muted/40" />
          <Skeleton className="h-4 w-3/4 bg-muted/40" />
          <Skeleton className="h-5 w-20 bg-muted/40 rounded-full" />
        </div>
        <div className="p-4 space-y-2 flex flex-col items-end">
          <Skeleton className="h-3 w-16 bg-muted/40" />
          <Skeleton className="h-4 w-3/4 bg-muted/40" />
          <Skeleton className="h-5 w-20 bg-muted/40 rounded-full" />
        </div>
      </div>

      {/* VS bar */}
      <div className="bg-muted/20 py-1.5 flex justify-center">
        <Skeleton className="h-3 w-8 bg-muted/40" />
      </div>

      {/* Metric rows */}
      <div className="px-4 py-2 space-y-1">
        {(
          ["india", "worldwide", "budget", "roi", "imdb", "opening"] as const
        ).map((key) => (
          <div
            key={key}
            className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 py-2"
          >
            <Skeleton className="h-3 w-16 ml-auto bg-muted/30" />
            <Skeleton className="h-3 w-20 bg-muted/30" />
            <Skeleton className="h-3 w-16 bg-muted/30" />
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="grid grid-cols-2 divide-x divide-border border-t border-border/30">
        <div className="py-2.5 flex justify-center">
          <Skeleton className="h-4 w-16 bg-muted/30" />
        </div>
        <div className="py-2.5 flex justify-center">
          <Skeleton className="h-4 w-16 bg-muted/30" />
        </div>
      </div>
    </div>
  );
}
