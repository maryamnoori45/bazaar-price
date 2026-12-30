"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import {
  DICTIONARIES,
  LOCALES,
  formatPrice,
  isLocale,
  localeMeta,
  relativeTime,
  toLatinDigits,
  type Locale,
} from "@/lib/i18n";
import {
  latestPrices,
  normalizeMarket,
  type MarketFilter,
  type PriceRow,
  type VerifiedPriceRow,
} from "@/lib/prices";

type PricesResponse = {
  market: string | null;
  updated_at: string | null;
  source?: string;
  last_verified?: string;
  prices: VerifiedPriceRow[];
  user_reports?: PriceRow[];
};

type DisplayRow = {
  key: string;
  item: string;
  price: number;
  unit: string | null;
  market: string | null;
  created_at: string;
  source: string | null;
  last_verified: string | null;
  date: string | null;
  isVerified: boolean;
};

type MessageKey =
  | "missingItem"
  | "invalidPrice"
  | "submitSuccess"
  | "submitError";

const LOCALE_STORAGE_KEY = "bazaarprice-locale";

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>("fa");
  const [rows, setRows] = useState<DisplayRow[]>([]);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [datasetSource, setDatasetSource] = useState<string | null>(null);
  const [datasetVerified, setDatasetVerified] = useState<string | null>(null);
  const [market, setMarket] = useState<MarketFilter>("all");
  const [itemQuery, setItemQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);

  const [item, setItem] = useState("");
  const [price, setPrice] = useState("");
  const [unit, setUnit] = useState("");
  const [formMarket, setFormMarket] = useState<"Herat" | "Kabul">("Herat");
  const [submitting, setSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState<{
    type: "ok" | "err";
    key: MessageKey;
  } | null>(null);

  const dict = DICTIONARIES[locale];

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (isLocale(saved)) setLocale(saved);
    } catch {
      // Storage may be unavailable in private browsing.
    }
  }, []);

  useEffect(() => {
    const meta = localeMeta(locale);
    document.documentElement.lang = meta.lang;
    document.documentElement.dir = meta.dir;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage errors.
    }
  }, [locale]);

  const loadPrices = useCallback(async () => {
    setLoading(true);
    setLoadFailed(false);
    try {
      const res = await fetch("/api/prices", { cache: "no-store" });
      const data = (await res.json()) as PricesResponse & { error?: string };
      if (!res.ok) throw new Error(data.error || "load failed");

      const verified: DisplayRow[] = (data.prices ?? []).map((row, index) => ({
        key: `verified-${row.market}-${row.item}-${index}`,
        item: row.item,
        price: Number(row.price),
        unit: row.unit ?? null,
        market: row.market,
        created_at: row.last_verified || row.date || "",
        source: row.source ?? null,
        last_verified: row.last_verified ?? null,
        date: row.date ?? null,
        isVerified: true,
      }));

      const reports: DisplayRow[] = (data.user_reports ?? []).map(
        (row, index) => ({
          key: `report-${row.market}-${row.item}-${row.created_at}-${index}`,
          item: row.item,
          price: Number(row.price),
          unit: row.unit ?? null,
          market: row.market,
          created_at: row.created_at,
          source: row.source ?? null,
          last_verified: row.last_verified ?? null,
          date: null,
          isVerified: false,
        })
      );

      setRows([...verified, ...reports]);
      setUpdatedAt(data.updated_at ?? null);
      setDatasetSource(data.source ?? null);
      setDatasetVerified(data.last_verified ?? null);
    } catch {
      setLoadFailed(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadPrices();
  }, [loadPrices]);

  const visiblePrices = useMemo(() => {
    const query = itemQuery.trim().toLowerCase();
    const deduped = latestPrices(
      rows.map((row) => ({
        item: row.item,
        price: row.price,
        unit: row.unit,
        market: row.market,
        created_at: row.created_at,
      })),
      market
    );
    const keys = new Set(
      deduped.map((row) =>
        `${normalizeMarket(row.market)}::${row.item.trim().toLowerCase()}`
      )
    );
    const matched = rows.filter(
      (row) =>
        (market === "all" || normalizeMarket(row.market) === market) &&
        keys.has(
          `${normalizeMarket(row.market)}::${row.item.trim().toLowerCase()}`
        )
    );
    return query
      ? matched.filter((row) => row.item.toLowerCase().includes(query))
      : matched;
  }, [rows, market, itemQuery]);

  const marketOptions: { value: MarketFilter; label: string }[] = [
    { value: "all", label: dict.marketAll },
    { value: "Herat", label: dict.herat },
    { value: "Kabul", label: dict.kabul },
  ];

  function marketText(value: string | null | undefined): string {
    const normalized = normalizeMarket(value);
    if (normalized === "Herat") return dict.herat;
    if (normalized === "Kabul") return dict.kabul;
    return value?.trim() || dict.unknownMarket;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormMessage(null);

    const trimmedItem = item.trim();
    const numericPrice = Number(toLatinDigits(price.trim()));

    if (!trimmedItem) {
      setFormMessage({ type: "err", key: "missingItem" });
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setFormMessage({ type: "err", key: "invalidPrice" });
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
      if (!res.ok) throw new Error("submit failed");

      setItem("");
      setPrice("");
      setUnit("");
      setFormMessage({ type: "ok", key: "submitSuccess" });
      await loadPrices();
    } catch {
      setFormMessage({ type: "err", key: "submitError" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-md px-4 pb-12 pt-6">
      <div
        className="mb-5 grid grid-cols-3 gap-2"
        role="group"
        aria-label={dict.languageLabel}
      >
        {LOCALES.map((option) => {
          const active = locale === option.code;
          return (
            <button
              key={option.code}
              type="button"
              onClick={() => setLocale(option.code)}
              aria-pressed={active}
              className={`min-h-[44px] rounded-xl border px-2 text-sm font-semibold transition-colors ${
                active
                  ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <header className="mb-5">
        <p className="text-xs font-semibold tracking-wide text-emerald-700">
          BazaarPrice AFG
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
          {dict.title}
        </h1>
        <p className="mt-1 text-sm text-slate-500">{dict.subtitle}</p>
        {updatedAt && (
          <p className="mt-2 text-xs text-slate-400">
            {dict.lastUpdated} {relativeTime(updatedAt, locale)}
          </p>
        )}
        {datasetSource && (
          <p className="mt-1 text-xs text-slate-400">
            {dict.verifiedSource}: {datasetSource}
            {datasetVerified ? ` (${dict.verifiedOn} ${datasetVerified})` : ""}
          </p>
        )}
      </header>

      <section className="mb-5 space-y-3" aria-label={dict.filtersLabel}>
        <div
          className="grid grid-cols-3 gap-2"
          role="group"
          aria-label={dict.marketFilterLabel}
        >
          {marketOptions.map((option) => {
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
          <label
            htmlFor="item-filter"
            className="mb-1 block text-xs font-medium text-slate-600"
          >
            {dict.itemFilterLabel}
          </label>
          <input
            id="item-filter"
            type="search"
            value={itemQuery}
            onChange={(e) => setItemQuery(e.target.value)}
            placeholder={dict.itemFilterPlaceholder}
            className="min-h-[48px] w-full rounded-xl border border-slate-200 bg-white px-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-100"
          />
        </div>
      </section>

      <section className="mb-6" aria-label={dict.pricesLabel}>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-800">
            {dict.pricesLabel}
          </h2>
          {!loading && !loadFailed && (
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-xs font-medium text-slate-600">
              {dict.countLabel(visiblePrices.length)}
            </span>
          )}
        </div>

        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
            {dict.loading}
          </div>
        ) : loadFailed ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-center">
            <p className="text-sm text-red-700">{dict.loadError}</p>
            <button
              type="button"
              onClick={() => void loadPrices()}
              className="mt-3 min-h-[44px] rounded-xl bg-red-700 px-5 text-sm font-semibold text-white"
            >
              {dict.retry}
            </button>
          </div>
        ) : visiblePrices.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
            {rows.length === 0 ? dict.emptyNoPrices : dict.emptyNoMatch}
          </div>
        ) : (
          <ul className="space-y-2.5">
            {visiblePrices.map((row) => (
              <li
                key={row.key}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-lg font-bold text-slate-900">
                      {row.item}
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-800">
                        {marketText(row.market)}
                      </span>
                      <span>
                        {row.isVerified && row.last_verified
                          ? `${dict.verifiedOn} ${row.last_verified}`
                          : relativeTime(row.created_at, locale)}
                      </span>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5">
                        {row.isVerified ? dict.verifiedSource : dict.userReport}
                      </span>
                    </div>
                    {row.source && (
                      <a
                        href={row.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-block max-w-full truncate text-xs font-medium text-emerald-700 underline"
                      >
                        {row.source}
                      </a>
                    )}
                  </div>
                  <div className="shrink-0 text-left">
                    <p className="whitespace-nowrap text-xl font-bold text-emerald-700">
                      {formatPrice(row.price, locale)}
                    </p>
                    <p className="text-xs text-slate-500">
                      {dict.currency}
                      {row.unit ? ` / ${row.unit}` : ""}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
        aria-label={dict.formLabel}
      >
        <h2 className="text-lg font-bold text-slate-900">{dict.formLabel}</h2>
        <p className="mt-0.5 text-xs text-slate-500">{dict.formHint}</p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div>
            <label
              htmlFor="price-item"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              {dict.itemLabel}
            </label>
            <input
              id="price-item"
              type="text"
              required
              maxLength={120}
              value={item}
              onChange={(e) => setItem(e.target.value)}
              placeholder={dict.itemPlaceholder}
              className="min-h-[48px] w-full rounded-xl border border-slate-200 px-4 text-base focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-100"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="price-value"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                {dict.priceLabel}
              </label>
              <input
                id="price-value"
                type="text"
                inputMode="decimal"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder={dict.pricePlaceholder}
                className="min-h-[48px] w-full rounded-xl border border-slate-200 px-4 text-base focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-100"
              />
            </div>
            <div>
              <label
                htmlFor="price-unit"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                {dict.unitLabel}
              </label>
              <input
                id="price-unit"
                type="text"
                maxLength={40}
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder={dict.unitPlaceholder}
                className="min-h-[48px] w-full rounded-xl border border-slate-200 px-4 text-base focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-100"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="price-market"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              {dict.marketLabel}
            </label>
            <select
              id="price-market"
              value={formMarket}
              onChange={(e) =>
                setFormMarket(e.target.value as "Herat" | "Kabul")
              }
              className="min-h-[48px] w-full rounded-xl border border-slate-200 bg-white px-4 text-base focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-100"
            >
              <option value="Herat">{dict.herat}</option>
              <option value="Kabul">{dict.kabul}</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="min-h-[52px] w-full rounded-xl bg-emerald-700 text-base font-bold text-white shadow-sm transition-colors hover:bg-emerald-800 disabled:opacity-60"
          >
            {submitting ? dict.submitting : dict.submit}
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
              {dict[formMessage.key]}
            </p>
          )}
        </form>
      </section>
    </main>
  );
}
