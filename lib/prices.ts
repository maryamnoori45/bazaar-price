export type PriceRow = {
  item: string;
  price: number;
  unit: string | null;
  market: string | null;
  created_at: string;
  source?: string | null;
  last_verified?: string | null;
};

export type VerifiedPriceRow = {
  item: string;
  price: number;
  unit: string;
  market: string;
  date: string;
  source: string;
  last_verified: string;
};

export type MarketFilter = "all" | "Herat" | "Kabul";

export function normalizeMarket(value: string | null | undefined): MarketFilter {
  const raw = (value ?? "").trim().toLowerCase();
  if (raw === "herat" || raw === "hrt" || raw === "\u0647\u0631\u0627\u062a") return "Herat";
  if (raw === "kabul" || raw === "kbl" || raw === "\u06a9\u0627\u0628\u0644") return "Kabul";
  return "all";
}

export function canonicalMarket(
  value: string | null | undefined
): "Herat" | "Kabul" | null {
  const normalized = normalizeMarket(value);
  return normalized === "all" ? null : normalized;
}

function itemKey(item: string, market: string | null): string {
  return `${normalizeMarket(market)}::${item.trim().toLowerCase()}`;
}

/** Keep only the newest row for each (market, item) pair. */
export function latestPrices(rows: PriceRow[], market?: MarketFilter): PriceRow[] {
  const filtered =
    market && market !== "all"
      ? rows.filter((row) => normalizeMarket(row.market) === market)
      : rows;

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
