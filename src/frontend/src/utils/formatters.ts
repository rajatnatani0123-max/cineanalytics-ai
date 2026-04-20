// ─────────────────────────────────────────────────────────────────────────────
// CineAnalytics AI — Currency & Data Formatters
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Format INR in Crores: ₹332.72Cr
 */
export function formatINR(amount: bigint | number | undefined | null): string {
  if (amount == null) return "—";
  const num = typeof amount === "bigint" ? Number(amount) : amount;
  const crores = num / 1_00_00_000;
  if (crores >= 100) return `₹${crores.toFixed(0)}Cr`;
  if (crores >= 10) return `₹${crores.toFixed(1)}Cr`;
  return `₹${crores.toFixed(2)}Cr`;
}

/**
 * Format USD in Millions: $45.2M
 */
export function formatUSD(amount: bigint | number | undefined | null): string {
  if (amount == null) return "—";
  const num = typeof amount === "bigint" ? Number(amount) : amount;
  const millions = num / 1_000_000;
  if (millions >= 100) return `$${millions.toFixed(0)}M`;
  if (millions >= 10) return `$${millions.toFixed(1)}M`;
  return `$${millions.toFixed(2)}M`;
}

/**
 * Format a raw crore number (already in Cr units) to display
 */
export function formatCrores(crores: number | undefined | null): string {
  if (crores == null) return "—";
  if (crores >= 100) return `₹${crores.toFixed(0)}Cr`;
  if (crores >= 10) return `₹${crores.toFixed(1)}Cr`;
  return `₹${crores.toFixed(2)}Cr`;
}

/**
 * Format percentage change with sign
 */
export function formatPctChange(pct: number | undefined | null): string {
  if (pct == null) return "—";
  const sign = pct > 0 ? "+" : "";
  return `${sign}${pct.toFixed(1)}%`;
}

/**
 * Format a number with comma separators
 */
export function formatNumber(n: number | bigint | undefined | null): string {
  if (n == null) return "—";
  const num = typeof n === "bigint" ? Number(n) : n;
  return num.toLocaleString("en-IN");
}

/**
 * Format ISO date string to short display: "Apr 2025"
 */
export function formatReleaseDate(dateStr: string | undefined | null): string {
  if (!dateStr) return "—";
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
  } catch {
    return dateStr;
  }
}

/**
 * Convert bigint INR paise/rupees to crore float
 */
export function toCrores(amount: bigint | number | undefined | null): number {
  if (amount == null) return 0;
  const num = typeof amount === "bigint" ? Number(amount) : amount;
  return num / 1_00_00_000;
}

/**
 * Convert bigint USD cents/dollars to million float
 */
export function toMillions(amount: bigint | number | undefined | null): number {
  if (amount == null) return 0;
  const num = typeof amount === "bigint" ? Number(amount) : amount;
  return num / 1_000_000;
}

/**
 * Compute clash delta between two numeric values
 */
export function computeClashDeltas(
  val1: number,
  val2: number,
): { delta: number; pct: number; winner: 1 | 2 } {
  const delta = val1 - val2;
  const base = Math.max(Math.abs(val1), Math.abs(val2), 1);
  const pct = (Math.abs(delta) / base) * 100;
  return { delta, pct, winner: val1 >= val2 ? 1 : 2 };
}

/**
 * Returns CSS animation delay for staggered list items
 */
export function clashStaggerDelay(index: number): string {
  return `${index * 50}ms`;
}
