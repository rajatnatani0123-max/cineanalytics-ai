import type { Movie } from "@/types";
import { toCrores, toMillions } from "@/utils/formatters";
// ─────────────────────────────────────────────────────────────────────────────
// MovieComparisonBarChart — Side-by-side grouped bar chart for two movies
// ─────────────────────────────────────────────────────────────────────────────
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// ─── Sample movies (standalone fallback) ──────────────────────────────────────
export const SAMPLE_MOVIE_A: Movie = {
  movie_id: 1n,
  title: "Pathaan",
  title_slug: "pathaan",
  primary_language: "Hindi",
  release_date: "2023-01-25",
  release_year: 2023,
  release_format: "IMAX",
  director: "Siddharth Anand",
  lead_cast: ["Shah Rukh Khan", "Deepika Padukone"],
  studio: "Yash Raj Films",
  is_franchise: true,
  franchise_name: "YRF Spy Universe",
  is_holiday_release: true,
  holiday_name: "Republic Day",
  budget_inr: 2500000000n,
  india_net: 54300000000n,
  worldwide_gross: 10500000000n,
  imdb_rating: 5.9,
  audience_score: 80,
  critic_score: 65,
  verdict: "BLOCKBUSTER",
};

export const SAMPLE_MOVIE_B: Movie = {
  movie_id: 2n,
  title: "Jawan",
  title_slug: "jawan",
  primary_language: "Hindi",
  release_date: "2023-09-07",
  release_year: 2023,
  release_format: "IMAX",
  director: "Atlee",
  lead_cast: ["Shah Rukh Khan", "Nayanthara", "Vijay Sethupathi"],
  studio: "Red Chillies Entertainment",
  is_franchise: false,
  is_holiday_release: false,
  budget_inr: 3000000000n,
  india_net: 64000000000n,
  worldwide_gross: 12000000000n,
  imdb_rating: 6.8,
  audience_score: 87,
  critic_score: 72,
  verdict: "BLOCKBUSTER",
};

// ─── Bar data shape ────────────────────────────────────────────────────────────
interface BarRow {
  metric: string;
  movieA: number;
  movieB: number;
}

function toBarData(a: Movie, b: Movie): BarRow[] {
  const indiaNettA = toCrores(a.india_net);
  const indiaNettB = toCrores(b.india_net);
  const worldwideA = toMillions(a.worldwide_gross);
  const worldwideB = toMillions(b.worldwide_gross);
  const budgetA = toCrores(a.budget_inr);
  const budgetB = toCrores(b.budget_inr);
  const roiA =
    budgetA > 0
      ? Number.parseFloat(((indiaNettA / budgetA) * 100).toFixed(1))
      : 0;
  const roiB =
    budgetB > 0
      ? Number.parseFloat(((indiaNettB / budgetB) * 100).toFixed(1))
      : 0;

  return [
    {
      metric: "India Net (₹Cr)",
      movieA: Number.parseFloat(indiaNettA.toFixed(1)),
      movieB: Number.parseFloat(indiaNettB.toFixed(1)),
    },
    {
      metric: "Worldwide ($M)",
      movieA: Number.parseFloat(worldwideA.toFixed(1)),
      movieB: Number.parseFloat(worldwideB.toFixed(1)),
    },
    {
      metric: "Budget (₹Cr)",
      movieA: Number.parseFloat(budgetA.toFixed(1)),
      movieB: Number.parseFloat(budgetB.toFixed(1)),
    },
    { metric: "ROI %", movieA: roiA, movieB: roiB },
    {
      metric: "IMDB Rating",
      movieA: a.imdb_rating ?? 0,
      movieB: b.imdb_rating ?? 0,
    },
    {
      metric: "Audience Score",
      movieA: a.audience_score ?? 0,
      movieB: b.audience_score ?? 0,
    },
  ];
}

// ─── Tooltip ──────────────────────────────────────────────────────────────────
interface TooltipPayloadItem {
  name: string;
  value: number;
  color: string;
  dataKey: string;
}
interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}

function formatMetricValue(metric: string, value: number): string {
  if (metric === "India Net (₹Cr)" || metric === "Budget (₹Cr)")
    return `₹${value.toFixed(1)}Cr`;
  if (metric === "Worldwide ($M)") return `$${value.toFixed(1)}M`;
  if (metric === "ROI %") return `${value.toFixed(1)}%`;
  return value.toFixed(1);
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border bg-popover px-4 py-3 shadow-lg text-sm space-y-1 min-w-[160px]">
      <p className="font-semibold text-foreground mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2">
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ background: entry.color }}
          />
          <span className="text-muted-foreground truncate max-w-[80px]">
            {entry.name}:
          </span>
          <span className="font-medium text-foreground ml-auto">
            {formatMetricValue(label ?? "", entry.value)}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────
interface MovieComparisonBarChartProps {
  movieA?: Movie;
  movieB?: Movie;
  title?: string;
}

export function MovieComparisonBarChart({
  movieA = SAMPLE_MOVIE_A,
  movieB = SAMPLE_MOVIE_B,
  title = "Movie Comparison",
}: MovieComparisonBarChartProps) {
  const barData = toBarData(movieA, movieB);
  const indiaNettColor = "oklch(0.63 0.21 54)";
  const overseasColor = "oklch(0.55 0.18 250)";
  const tickColor = "oklch(0.65 0.01 0)";
  const gridColor = "oklch(0.22 0.01 0)";

  return (
    <div className="animate-chart-draw-on-load space-y-4">
      {title && <h3 className="text-subtitle text-foreground px-1">{title}</h3>}
      <ResponsiveContainer width="100%" height={340}>
        <BarChart
          data={barData}
          margin={{ top: 8, right: 16, left: 8, bottom: 0 }}
          barGap={4}
          barCategoryGap="30%"
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={gridColor}
            vertical={false}
          />
          <XAxis
            dataKey="metric"
            tick={{ fill: tickColor, fontSize: 10 }}
            axisLine={{ stroke: gridColor }}
            tickLine={false}
            interval={0}
          />
          <YAxis
            tick={{ fill: tickColor, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={48}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ fill: "oklch(0.22 0.01 0 / 0.4)" }}
          />
          <Legend
            wrapperStyle={{ fontSize: 12, color: tickColor, paddingTop: 8 }}
            iconType="square"
            iconSize={10}
          />
          <Bar dataKey="movieA" name={movieA.title} radius={[3, 3, 0, 0]}>
            {barData.map((row) => (
              <Cell
                key={`a-${row.metric}`}
                fill={indiaNettColor}
                fillOpacity={0.9}
              />
            ))}
          </Bar>
          <Bar dataKey="movieB" name={movieB.title} radius={[3, 3, 0, 0]}>
            {barData.map((row) => (
              <Cell
                key={`b-${row.metric}`}
                fill={overseasColor}
                fillOpacity={0.9}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
