import type { LanguageBreakdown } from "@/types";
import { toCrores } from "@/utils/formatters";
// ─────────────────────────────────────────────────────────────────────────────
// LanguagePieChart — Language version revenue share pie chart
// ─────────────────────────────────────────────────────────────────────────────
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

// ─── Sample data (standalone fallback) ────────────────────────────────────────
const SAMPLE_LANGUAGE_DATA: LanguageBreakdown[] = [
  {
    id: 1n,
    movie_id: 1n,
    language: "Hindi",
    version_type: "ORIGINAL",
    screen_share_pct: 72,
    india_net: 39116000000n,
  },
  {
    id: 2n,
    movie_id: 1n,
    language: "Tamil",
    version_type: "DUBBED",
    screen_share_pct: 12,
    india_net: 6519000000n,
  },
  {
    id: 3n,
    movie_id: 1n,
    language: "Telugu",
    version_type: "DUBBED",
    screen_share_pct: 9,
    india_net: 4889000000n,
  },
  {
    id: 4n,
    movie_id: 1n,
    language: "Kannada",
    version_type: "DUBBED",
    screen_share_pct: 4,
    india_net: 2172000000n,
  },
  {
    id: 5n,
    movie_id: 1n,
    language: "Malayalam",
    version_type: "DUBBED",
    screen_share_pct: 3,
    india_net: 1629000000n,
  },
];

// ─── Slice colors (6 distinct oklch tokens) ───────────────────────────────────
const SLICE_COLORS = [
  "oklch(0.63 0.21 54)", // Saffron — primary india-nett
  "oklch(0.55 0.18 250)", // Cobalt — overseas
  "oklch(0.72 0.24 153)", // Emerald — blockbuster green
  "oklch(0.7 0.18 70)", // Gold
  "oklch(0.6 0.14 200)", // Teal
  "oklch(0.48 0.22 22)", // Burgundy
];

// ─── Derived shape ────────────────────────────────────────────────────────────
interface PieSlice {
  language: string;
  value: number; // crores
  pct: number;
}

function toPieData(breakdown: LanguageBreakdown[]): PieSlice[] {
  const totals = new Map<string, number>();
  for (const item of breakdown) {
    const crores = toCrores(item.india_net);
    totals.set(item.language, (totals.get(item.language) ?? 0) + crores);
  }
  const total = Array.from(totals.values()).reduce((s, v) => s + v, 0);
  return Array.from(totals.entries()).map(([language, value]) => ({
    language,
    value: Number.parseFloat(value.toFixed(2)),
    pct: total > 0 ? Number.parseFloat(((value / total) * 100).toFixed(1)) : 0,
  }));
}

// ─── Custom label rendered outside slice ─────────────────────────────────────
interface LabelProps {
  cx: number;
  cy: number;
  midAngle: number;
  outerRadius: number;
  language: string;
  pct: number;
}

function renderLabel({
  cx,
  cy,
  midAngle,
  outerRadius,
  language,
  pct,
}: LabelProps) {
  if (pct < 4) return null; // skip tiny slices
  const RADIAN = Math.PI / 180;
  const radius = outerRadius + 28;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text
      x={x}
      y={y}
      fill="oklch(0.65 0.01 0)"
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
      fontSize={11}
      fontFamily="var(--font-body)"
    >
      {`${language} ${pct}%`}
    </text>
  );
}

// ─── Tooltip ──────────────────────────────────────────────────────────────────
interface TooltipPayloadItem {
  name: string;
  value: number;
  payload: PieSlice;
}
interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  const slice = payload[0].payload;
  return (
    <div className="rounded-lg border border-border bg-popover px-4 py-3 shadow-lg text-sm space-y-1">
      <p className="font-semibold text-foreground">{slice.language}</p>
      <p className="text-muted-foreground">
        Revenue:{" "}
        <span className="text-india-nett font-medium">
          ₹{slice.value.toFixed(1)}Cr
        </span>
      </p>
      <p className="text-muted-foreground">
        Share: <span className="font-medium text-foreground">{slice.pct}%</span>
      </p>
    </div>
  );
}

// ─── Center label rendered as a Recharts customized layer ────────────────────
interface CenterLabelLayerProps {
  totalCrores: number;
  width?: number;
  height?: number;
}

function CenterLabelLayer({
  totalCrores,
  width = 400,
  height = 320,
}: CenterLabelLayerProps) {
  const cx = width / 2;
  const cy = height / 2;
  return (
    <g>
      <text
        x={cx}
        y={cy - 8}
        textAnchor="middle"
        fill="oklch(0.92 0.01 0)"
        fontSize={13}
        fontWeight={600}
        fontFamily="var(--font-display)"
      >
        Language
      </text>
      <text
        x={cx}
        y={cy + 10}
        textAnchor="middle"
        fill="oklch(0.92 0.01 0)"
        fontSize={13}
        fontWeight={600}
        fontFamily="var(--font-display)"
      >
        Share
      </text>
      <text
        x={cx}
        y={cy + 28}
        textAnchor="middle"
        fill="oklch(0.65 0.01 0)"
        fontSize={11}
        fontFamily="var(--font-body)"
      >
        ₹{totalCrores.toFixed(0)}Cr
      </text>
    </g>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────
interface LanguagePieChartProps {
  data?: LanguageBreakdown[];
  title?: string;
}

export function LanguagePieChart({
  data = SAMPLE_LANGUAGE_DATA,
  title = "Language Version Share",
}: LanguagePieChartProps) {
  const pieData = toPieData(data);
  const totalCrores = pieData.reduce((s, d) => s + d.value, 0);

  return (
    <div className="animate-chart-draw-on-load space-y-4">
      {title && <h3 className="text-subtitle text-foreground px-1">{title}</h3>}
      <ResponsiveContainer width="100%" height={320}>
        <PieChart>
          <Pie
            data={pieData}
            dataKey="value"
            nameKey="language"
            cx="50%"
            cy="50%"
            innerRadius={72}
            outerRadius={110}
            paddingAngle={3}
            labelLine={false}
            label={(props: LabelProps) => renderLabel(props)}
          >
            {pieData.map((entry, index) => (
              <Cell
                key={`cell-${entry.language}`}
                fill={SLICE_COLORS[index % SLICE_COLORS.length]}
                stroke="oklch(0.1 0 0)"
                strokeWidth={1.5}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{
              fontSize: 12,
              color: "oklch(0.65 0.01 0)",
              paddingTop: 8,
            }}
            formatter={(value: string) => value}
          />
          <CenterLabelLayer totalCrores={totalCrores} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
