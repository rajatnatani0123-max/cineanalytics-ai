// ─────────────────────────────────────────────────────────────────────────────
// ChartsShowcase — Demo page rendering all three chart components
// ─────────────────────────────────────────────────────────────────────────────
import {
  DayWiseLineChart,
  LanguagePieChart,
  MovieComparisonBarChart,
} from "@/components/Charts";

interface ShowcaseSectionProps {
  id: string;
  label: string;
  description: string;
  children: React.ReactNode;
  variant?: "default" | "muted";
}

function ShowcaseSection({
  id,
  label,
  description,
  children,
  variant = "default",
}: ShowcaseSectionProps) {
  return (
    <section
      id={id}
      data-ocid={`charts-showcase.${id}.section`}
      className={`py-10 px-4 md:px-8 ${variant === "muted" ? "bg-muted/30" : "bg-background"}`}
    >
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Section heading */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="inline-block h-3 w-1 rounded-full bg-[oklch(var(--india-nett))]" />
            <p className="text-mono uppercase tracking-widest">{label}</p>
          </div>
          <p className="text-muted-foreground text-sm max-w-lg">
            {description}
          </p>
        </div>

        {/* Chart card */}
        <div className="surface-elevated rounded-xl p-6">{children}</div>
      </div>
    </section>
  );
}

export function ChartsShowcase() {
  return (
    <main
      data-ocid="charts-showcase.page"
      className="min-h-screen bg-background"
    >
      {/* Page header */}
      <header className="bg-card border-b border-border py-8 px-4 md:px-8">
        <div className="max-w-4xl mx-auto space-y-2">
          <h1 className="text-display text-foreground">
            Box Office Analytics Charts
          </h1>
          <p className="text-muted-foreground text-body max-w-xl">
            Interactive data visualizations for CineAnalytics AI — day-wise
            trends, language share breakdowns, and head-to-head movie
            comparisons.
          </p>
          {/* Chart nav pills */}
          <nav
            className="flex flex-wrap gap-2 pt-2"
            aria-label="Chart sections"
          >
            {[
              { href: "#day-wise-line", label: "Day-wise Line" },
              { href: "#language-pie", label: "Language Pie" },
              { href: "#movie-bar", label: "Movie Comparison" },
            ].map(({ href, label }) => (
              <a
                key={href}
                href={href}
                data-ocid={`charts-showcase.nav.${href.slice(1)}`}
                className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground hover:text-foreground hover:border-[oklch(var(--india-nett))] transition-smooth"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Section 1: Line Chart */}
      <ShowcaseSection
        id="day-wise-line"
        label="Chart 01 — Line Chart"
        description="Daily India Nett collections (₹Cr) vs Overseas revenue ($M) over the first 10 days of release. Dual Y-axis for comparable scale."
        variant="default"
      >
        <DayWiseLineChart title="Day-wise Collections — Pathaan (2023)" />
      </ShowcaseSection>

      {/* Section 2: Pie Chart */}
      <ShowcaseSection
        id="language-pie"
        label="Chart 02 — Pie Chart"
        description="Breakdown of India Nett revenue by language version. Hover each slice to see crore-level detail."
        variant="muted"
      >
        <LanguagePieChart title="Language Version Revenue Share" />
      </ShowcaseSection>

      {/* Section 3: Bar Chart */}
      <ShowcaseSection
        id="movie-bar"
        label="Chart 03 — Bar Chart"
        description="Side-by-side comparison of key box office metrics for two films. India Nett, Worldwide Gross, Budget, ROI, and critic scores."
        variant="default"
      >
        <MovieComparisonBarChart title="Pathaan vs Jawan — Metric Comparison" />
      </ShowcaseSection>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-6 px-4 md:px-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()}. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-foreground transition-smooth"
        >
          caffeine.ai
        </a>
      </footer>
    </main>
  );
}
