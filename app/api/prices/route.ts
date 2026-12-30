import { readFileSync } from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";
import {
  canonicalMarket,
  latestPrices,
  normalizeMarket,
  type MarketFilter,
  type PriceRow,
} from "@/lib/prices";

export const dynamic = "force-dynamic";

type VerifiedPrice = {
  item: string;
  price: number;
  unit: string;
  market: string;
  date: string;
  source: string;
  last_verified: string;
};

type VerifiedDataset = {
  source: string;
  last_verified: string;
  records: VerifiedPrice[];
};

function loadVerifiedPrices(): VerifiedDataset {
  const file = path.join(process.cwd(), "data", "prices.json");
  const data = JSON.parse(readFileSync(file, "utf8")) as VerifiedDataset;
  return {
    source: data.source,
    last_verified: data.last_verified,
    records: Array.isArray(data.records) ? data.records : [],
  };
}

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const marketParam = (params.get("market") ?? params.get("\u0628\u0627\u0632\u0627\u0631") ?? "").trim();
  const itemQuery = (params.get("item") ?? params.get("\u0642\u0644\u0645") ?? "").trim().toLowerCase();
  const marketFilter: MarketFilter = normalizeMarket(marketParam);

  const dataset = loadVerifiedPrices();
  let prices = dataset.records.filter((row) => {
    if (marketFilter !== "all" && normalizeMarket(row.market) !== marketFilter) return false;
    if (itemQuery && !row.item.toLowerCase().includes(itemQuery)) return false;
    return true;
  });

  let userReports: PriceRow[] = [];
  const supabase = getSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("prices")
      .select("item, price, unit, market, created_at")
      .order("created_at", { ascending: false })
      .limit(2000);

    if (!error) {
      userReports = latestPrices((data ?? []) as PriceRow[], marketFilter);
      if (itemQuery) {
        userReports = userReports.filter((row) =>
          row.item.toLowerCase().includes(itemQuery)
        );
      }
    }
  }

  const timestamps = [
    dataset.last_verified,
    ...prices.map((row) => row.last_verified),
    ...userReports.map((row) => row.created_at),
  ].filter(Boolean);

  const response: Record<string, unknown> = {
    market: canonicalMarket(marketParam) ?? (marketParam || null),
    updated_at: timestamps.sort().at(-1) ?? null,
    source: dataset.source,
    last_verified: dataset.last_verified,
    prices,
    user_reports: userReports,
  };

  return NextResponse.json(response, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase is not configured" },
      { status: 500 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const item = typeof body.item === "string" ? body.item.trim() : "";
  const unit = typeof body.unit === "string" ? body.unit.trim() : "";
  const market = canonicalMarket(
    typeof body.market === "string" ? body.market : ""
  );
  const price = Number(body.price);

  if (!item || item.length > 120) {
    return NextResponse.json({ error: "item is required" }, { status: 400 });
  }
  if (!Number.isFinite(price) || price <= 0) {
    return NextResponse.json({ error: "price must be a positive number" }, { status: 400 });
  }
  if (!market) {
    return NextResponse.json({ error: "market must be Herat or Kabul" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("prices")
    .insert({
      item,
      price,
      unit: unit || null,
      market,
    })
    .select("item, price, unit, market, created_at")
    .single();

  if (error) {
    return NextResponse.json(
      { error: "Failed to save price", detail: error.message },
      { status: 502 }
    );
  }

  return NextResponse.json({ price: data }, { status: 201 });
}
