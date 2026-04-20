import type { DailyCollection } from "@/types";
import { toCrores, toMillions } from "@/utils/formatters";
// ─────────────────────────────────────────────────────────────────────────────
// DayWiseLineChart — Day-wise India Nett (₹Cr) + Overseas (M$) line chart
// ─────────────────────────────────────────────────────────────────────────────
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// ─── Sample data (standalone fallback) ────────────────────────────────────────
const SAMPLE_DAILY_DATA: DailyCollection[] = [
  {
    id: 1n,
    movie_id: 1n,
    collection_date: "2023-01-25",
    day_number: 1,
    release_phase: "DAY_1",
    india_net_daily: 5500000000n,
    overseas_daily_usd: 9000000n,
    is_estimate: false,
  },
  {
    id: 2n,
    movie_id: 1n,
    collection_date: "2023-01-26",
    day_number: 2,
    release_phase: "OPENING_WEEKEND",
    india_net_daily: 3600000000n,
    overseas_daily_usd: 6500000n,
    is_estimate: false,
  },
  {
    id: 3n,
    movie_id: 1n,
    collection_date: "2023-01-27",
    day_number: 3,
    release_phase: "OPENING_WEEKEND",
    india_net_daily: 3200000000n,
    overseas_daily_usd: 5800000n,
    is_estimate: false,
  },
  {
    id: 4n,
    movie_id: 1n,
    collection_date: "2023-01-28",
    day_number: 4,
    release_phase: "OPENING_WEEKEND",
    india_net_daily: 2100000000n,
    overseas_daily_usd: 4200000n,
    is_estimate: false,
  },
  {
    id: 5n,
    movie_id: 1n,
    collection_date: "2023-01-29",
    day_number: 5,
    release_phase: "WEEK_1",
    india_net_daily: 1900000000n,
    overseas_daily_usd: 3700000n,
    is_estimate: false,
  },
  {
    id: 6n,
    movie_id: 1n,
    collection_date: "2023-01-30",
    day_number: 6,
    release_phase: "WEEK_1",
    india_net_daily: 1600000000n,
    overseas_daily_usd: 3100000n,
    is_estimate: false,
  },
  {
    id: 7n,
    movie_id: 1n,
    collection_date: "2023-01-31",
    day_number: 7,
    release_phase: "WEEK_1",
    india_net_daily: 1400000000n,
    overseas_daily_usd: 2800000n,
    is_estimate: false,
  },
  {
    id: 8n,
    movie_id: 1n,
    collection_date: "2023-02-01",
    day_number: 8,
    release_phase: "WEEK_2",
    india_net_daily: 900000000n,
    overseas_daily_usd: 1900000n,
    is_estimate: false,
  },
  {
    id: 9n,
    movie_id: 1n,
    collection_date: "2023-02-02",
    day_number: 9,
    release_phase: "WEEK_2",
    india_net_daily: 800000000n,
    overseas_daily_usd: 1600000n,
    is_estimate: true,
  },
  {
    id: 10n,
    movie_id: 1n,
    collection_date: "2023-02-03",
    day_number: 10,
    release_phase: "WEEK_2",
    india_net_daily: 700000000n,
    overseas_daily_usd: 1400000n,
    is_estimate: true,
  },
];

// ─── Derived chart row type ────────────────────────────────────────────────────
interface ChartRow {
  day: string;
  indiaNett: number;
  overseas: number;
}

function toChartData(collections: DailyCollection[]): ChartRow[] {
  return collections
    .slice()
    .sort((a, b) => a.day_number - b.day_number)
    .map((c) => ({
      day: `Day ${c.day_number}`,
      indiaNett: Number.parseFloat(toCrores(c.india_net_daily).toFixed(2)),
      overseas: Number.parseFloat(toMillions(c.overseas_daily_usd).toFixed(2)),
    }));
}

// ─── Tooltip ──────────────────────────────────────────────────────────────────
interface TooltipPayloadItem {
  name: string;
  value: number;
  color: string;
}
interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border bg-popover px-4 py-3 shadow-lg text-sm space-y-1">
      <p className="font-semibold text-foreground mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2">
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ background: entry.color }}
          />
          <span className="text-muted-foreground">{entry.name}:</span>
          <span className="font-medium text-foreground">
            {entry.name === "India Nett (₹Cr)"
              ? `₹${entry.value.toFixed(1)}Cr`
              : `$${entry.value.toFixed(1)}M`}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────
interface DayWiseLineChartProps {
  data?: DailyCollection[];
  title?: string;
}

export function DayWiseLineChart({
  data = SAMPLE_DAILY_DATA,
  title = "Day-wise Box Office Collections",
}: DayWiseLineChartProps) {
  const chartData = toChartData(data);
  const indiaNettColor = "oklch(0.63 0.21 54)";
  const overseasColor = "oklch(0.55 0.18 250)";
  const tickColor = "oklch(0.65 0.01 0)";
  const gridColor = "oklch(0.22 0.01 0)";

  return (
    <div className="animate-chart-draw-on-load space-y-4">
      {title && <h3 className="text-subtitle text-foreground px-1">{title}</h3>}
      <ResponsiveContainer width="100%" height={320}>
        <LineChart
          data={chartData}
          margin={{ top: 8, right: 24, left: 8, bottom: 0 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={gridColor}
            vertical={false}
          />
          <XAxis
            dataKey="day"
            tick={{ fill: tickColor, fontSize: 11 }}
            axisLine={{ stroke: gridColor }}
            tickLine={false}
          />
          <YAxis
            yAxisId="left"
            orientation="left"
            tick={{ fill: tickColor, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v: number) => `₹${v}Cr`}
            width={56}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            tick={{ fill: tickColor, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v: number) => `$${v}M`}
            width={48}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: 12, color: tickColor, paddingTop: 8 }}
            iconType="circle"
            iconSize={8}
          />
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="indiaNett"
            name="India Nett (₹Cr)"
            stroke={indiaNettColor}
            strokeWidth={2.5}
            dot={{ r: 4, fill: indiaNettColor, strokeWidth: 0 }}
            activeDot={{ r: 6, fill: indiaNettColor }}
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="overseas"
            name="Overseas ($M)"
            stroke={overseasColor}
            strokeWidth={2.5}
            strokeDasharray="5 3"
            dot={{ r: 4, fill: overseasColor, strokeWidth: 0 }}
            activeDot={{ r: 6, fill: overseasColor }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
