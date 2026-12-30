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

export async function GET(request: NextRequest) {
  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase is not configured" },
      { status: 500 }
    );
  }

  const params = request.nextUrl.searchParams;
  const marketParam = (params.get("market") ?? params.get("بازار") ?? "").trim();
  const itemQuery = (params.get("item") ?? params.get("قلم") ?? "").trim().toLowerCase();
  const marketFilter: MarketFilter = normalizeMarket(marketParam);

  const { data, error } = await supabase
    .from("prices")
    .select("item, price, unit, market, created_at")
    .order("created_at", { ascending: false })
    .limit(2000);

  if (error) {
    return NextResponse.json(
      { error: "Failed to fetch prices", detail: error.message },
      { status: 502 }
    );
  }

  let prices = latestPrices((data ?? []) as PriceRow[], marketFilter);

  if (itemQuery) {
    prices = prices.filter((row) => row.item.toLowerCase().includes(itemQuery));
  }

  const updatedAt = prices.reduce<string | null>(
    (latest, row) => (!latest || row.created_at > latest ? row.created_at : latest),
    null
  );

  return NextResponse.json(
    {
      market: canonicalMarket(marketParam) ?? (marketParam || null),
      updated_at: updatedAt,
      prices,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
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
