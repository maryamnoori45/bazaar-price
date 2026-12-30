export type PriceRow = {
  item: string;
  price: number;
  unit: string | null;
  market: string | null;
  created_at: string;
};

export type MarketFilter = "all" | "Herat" | "Kabul";

export const MARKETS: { value: MarketFilter; label: string }[] = [
  { value: "all", label: "همه بازارها" },
  { value: "Herat", label: "هرات" },
  { value: "Kabul", label: "کابل" },
];

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

export function toLatinDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (digit) => String(PERSIAN_DIGITS.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
}

export function formatPrice(price: number): string {
  const formatted = Number(price).toLocaleString("en-US", {
    maximumFractionDigits: 2,
  });
  return toPersianDigits(formatted);
}

export function normalizeMarket(value: string | null | undefined): MarketFilter {
  const raw = (value ?? "").trim().toLowerCase();
  if (raw === "herat" || raw === "hrt" || raw === "هرات") return "Herat";
  if (raw === "kabul" || raw === "kbl" || raw === "کابل") return "Kabul";
  return "all";
}

export function marketLabel(market: string | null | undefined): string {
  const normalized = normalizeMarket(market);
  if (normalized === "Herat") return "هرات";
  if (normalized === "Kabul") return "کابل";
  return market?.trim() || "بازار نامشخص";
}

export function canonicalMarket(value: string | null | undefined): "Herat" | "Kabul" | null {
  const normalized = normalizeMarket(value);
  return normalized === "all" ? null : normalized;
}

export function relativeTimeFa(iso: string, now = Date.now()): string {
  const timestamp = new Date(iso).getTime();
  if (Number.isNaN(timestamp)) return "";
  const seconds = Math.max(0, Math.floor((now - timestamp) / 1000));
  if (seconds < 60) return "همین حالا";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${toPersianDigits(minutes)} دقیقه پیش`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${toPersianDigits(hours)} ساعت پیش`;
  const days = Math.floor(hours / 24);
  return `${toPersianDigits(days)} روز پیش`;
}

function itemKey(item: string, market: string | null): string {
  return `${normalizeMarket(market)}::${item.trim().toLowerCase()}`;
}

/** Keep only the newest row for each (market, item) pair. */
export function latestPrices(rows: PriceRow[], market?: MarketFilter): PriceRow[] {
  const filtered = market && market !== "all"
    ? rows.filter((row) => normalizeMarket(row.market) === market)
    : rows;

  // Rows are expected to be sorted newest first; sort defensively anyway.
  const sorted = [...filtered].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  const seen = new Set<string>();
  const result: PriceRow[] = [];
  for (const row of sorted) {
    const key = itemKey(row.item, row.market);
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(row);
  }
  return result;
}
