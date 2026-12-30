"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import {
  MARKETS,
  formatPrice,
  latestPrices,
  marketLabel,
  relativeTimeFa,
  toLatinDigits,
  toPersianDigits,
  type MarketFilter,
  type PriceRow,
} from "@/lib/prices";

type PricesResponse = {
  market: string | null;
  updated_at: string | null;
  prices: PriceRow[];
};

export default function HomePage() {
  const [rows, setRows] = useState<PriceRow[]>([]);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [market, setMarket] = useState<MarketFilter>("all");
  const [itemQuery, setItemQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [item, setItem] = useState("");
  const [price, setPrice] = useState("");
  const [unit, setUnit] = useState("");
  const [formMarket, setFormMarket] = useState<"Herat" | "Kabul">("Herat");
  const [submitting, setSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const loadPrices = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    try {
      const res = await fetch("/api/prices", { cache: "no-store" });
      const data = (await res.json()) as PricesResponse & { error?: string };
      if (!res.ok) throw new Error(data.error || "خطا در بارگیری نرخ‌ها");
      setRows(data.prices ?? []);
      setUpdatedAt(data.updated_at ?? null);
    } catch {
      setLoadError("بارگیری نرخ‌ها ممکن نشد. لطفاً دوباره تلاش کنید.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadPrices();
  }, [loadPrices]);

  const visiblePrices = useMemo(() => {
    const query = itemQuery.trim().toLowerCase();
    const latest = latestPrices(rows, market);
    return query
      ? latest.filter((row) => row.item.toLowerCase().includes(query))
      : latest;
  }, [rows, market, itemQuery]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormMessage(null);

    const trimmedItem = item.trim();
    const numericPrice = Number(toLatinDigits(price.trim()));

    if (!trimmedItem) {
      setFormMessage({ type: "err", text: "لطفاً نام قلم را وارد کنید." });
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setFormMessage({ type: "err", text: "لطفاً قیمت درستی وارد کنید." });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/prices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          item: trimmedItem,
          price: numericPrice,
          unit: unit.trim() || null,
          market: formMarket,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || "خطا در ثبت نرخ");

      setItem("");
      setPrice("");
      setUnit("");
      setFormMessage({ type: "ok", text: "نرخ شما ثبت شد. متشکرم!" });
      await loadPrices();
    } catch {
      setFormMessage({ type: "err", text: "ثبت نرخ ممکن نشد. لطفاً دوباره تلاش کنید." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-md px-4 pb-12 pt-6">
      <header className="mb-5">
        <p className="text-xs font-semibold tracking-wide text-emerald-700">BazaarPrice AFG</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">نرخ روز بازار</h1>
        <p className="mt-1 text-sm text-slate-500">نرخ‌های امروز بازارهای هرات و کابل</p>
        {updatedAt && (
          <p className="mt-2 text-xs text-slate-400">
            آخرین بروزرسانی: {relativeTimeFa(updatedAt)}
          </p>
        )}
      </header>

      <section className="mb-5 space-y-3" aria-label="فیلترها">
        <div className="grid grid-cols-3 gap-2" role="group" aria-label="فیلتر بازار">
          {MARKETS.map((option) => {
            const active = market === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setMarket(option.value)}
                aria-pressed={active}
                className={`min-h-[48px] rounded-xl border px-2 text-sm font-semibold transition-colors ${
                  active
                    ? "border-emerald-700 bg-emerald-700 text-white shadow-sm"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div>
          <label htmlFor="item-filter" className="mb-1 block text-xs font-medium text-slate-600">
            فیلتر بر اساس قلم
          </label>
          <input
            id="item-filter"
            type="search"
            value={itemQuery}
            onChange={(e) => setItemQuery(e.target.value)}
            placeholder="مثلاً گندم، آرد، برنج..."
            className="min-h-[48px] w-full rounded-xl border border-slate-200 bg-white px-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-100"
          />
        </div>
      </section>

      <section className="mb-6" aria-label="لیست نرخ‌ها">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-800">نرخ‌های ثبت‌شده</h2>
          {!loading && !loadError && (
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-xs font-medium text-slate-600">
              {toPersianDigits(visiblePrices.length)} قلم
            </span>
          )}
        </div>

        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
            در حال بارگیری نرخ‌ها...
          </div>
        ) : loadError ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-center">
            <p className="text-sm text-red-700">{loadError}</p>
            <button
              type="button"
              onClick={() => void loadPrices()}
              className="mt-3 min-h-[44px] rounded-xl bg-red-700 px-5 text-sm font-semibold text-white"
            >
              تلاش دوباره
            </button>
          </div>
        ) : visiblePrices.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
            {rows.length === 0
              ? "هنوز نرخی ثبت نشده است. نخستین نرخ را شما ثبت کنید!"
              : "نرخی مطابق فیلتر یافت نشد."}
          </div>
        ) : (
          <ul className="space-y-2.5">
            {visiblePrices.map((row, index) => (
              <li
                key={`${row.market ?? ""}-${row.item}-${row.created_at}-${index}`}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-lg font-bold text-slate-900">{row.item}</p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-800">
                        {marketLabel(row.market)}
                      </span>
                      <span>{relativeTimeFa(row.created_at)}</span>
                    </div>
                  </div>
                  <div className="shrink-0 text-left">
                    <p className="whitespace-nowrap text-xl font-bold text-emerald-700">
                      {formatPrice(row.price)}
                    </p>
                    <p className="text-xs text-slate-500">
                      افغانی{row.unit ? ` / ${row.unit}` : ""}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" aria-label="ثبت نرخ جدید">
        <h2 className="text-lg font-bold text-slate-900">ثبت نرخ جدید</h2>
        <p className="mt-0.5 text-xs text-slate-500">هر کسی می‌تواند نرخ امروز بازار را ثبت کند.</p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div>
            <label htmlFor="price-item" className="mb-1 block text-sm font-medium text-slate-700">
              نام قلم
            </label>
            <input
              id="price-item"
              type="text"
              required
              maxLength={120}
              value={item}
              onChange={(e) => setItem(e.target.value)}
              placeholder="مثلاً گندم"
              className="min-h-[48px] w-full rounded-xl border border-slate-200 px-4 text-base focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-100"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="price-value" className="mb-1 block text-sm font-medium text-slate-700">
                قیمت (افغانی)
              </label>
              <input
                id="price-value"
                type="text"
                inputMode="decimal"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="مثلاً ۵۰"
                className="min-h-[48px] w-full rounded-xl border border-slate-200 px-4 text-base focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-100"
              />
            </div>
            <div>
              <label htmlFor="price-unit" className="mb-1 block text-sm font-medium text-slate-700">
                واحد
              </label>
              <input
                id="price-unit"
                type="text"
                maxLength={40}
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder="مثلاً کیلوگرم"
                className="min-h-[48px] w-full rounded-xl border border-slate-200 px-4 text-base focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-100"
              />
            </div>
          </div>

          <div>
            <label htmlFor="price-market" className="mb-1 block text-sm font-medium text-slate-700">
              بازار
            </label>
            <select
              id="price-market"
              value={formMarket}
              onChange={(e) => setFormMarket(e.target.value as "Herat" | "Kabul")}
              className="min-h-[48px] w-full rounded-xl border border-slate-200 bg-white px-4 text-base focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-100"
            >
              <option value="Herat">هرات</option>
              <option value="Kabul">کابل</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="min-h-[52px] w-full rounded-xl bg-emerald-700 text-base font-bold text-white shadow-sm transition-colors hover:bg-emerald-800 disabled:opacity-60"
          >
            {submitting ? "در حال ثبت..." : "ثبت نرخ"}
          </button>

          {formMessage && (
            <p
              role="status"
              className={`rounded-xl px-3 py-2 text-sm font-medium ${
                formMessage.type === "ok"
                  ? "bg-emerald-50 text-emerald-800"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {formMessage.text}
            </p>
          )}
        </form>
      </section>
    </main>
  );
}
