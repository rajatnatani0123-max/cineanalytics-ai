interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES = {
  sm: "w-4 h-4 border-2",
  md: "w-8 h-8 border-2",
  lg: "w-12 h-12 border-[3px]",
};

export function LoadingSpinner({
  size = "md",
  className = "",
}: LoadingSpinnerProps) {
  return (
    <div
      className={`rounded-full border-muted border-t-primary animate-spin ${SIZE_CLASSES[size]} ${className}`}
      role="status"
      aria-label="Loading"
      data-ocid="loading.loading_state"
    />
  );
}

export function PageLoader() {
  return (
    <div
      className="flex-1 flex flex-col items-center justify-center gap-4 py-20"
      data-ocid="page.loading_state"
    >
      <LoadingSpinner size="lg" />
      <p className="text-sm text-muted-foreground animate-pulse">
        Loading analytics data…
      </p>
    </div>
  );
}

export default LoadingSpinner;
