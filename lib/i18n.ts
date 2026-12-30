export type Locale = "fa" | "ps" | "en";

export const LOCALES: {
  code: Locale;
  label: string;
  lang: string;
  dir: "rtl" | "ltr";
}[] = [
  { code: "fa", label: "\u062f\u0631\u06cc", lang: "fa-AF", dir: "rtl" },
  { code: "ps", label: "\u067e\u069a\u062a\u0648", lang: "ps-AF", dir: "rtl" },
  { code: "en", label: "English", lang: "en", dir: "ltr" },
];

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "fa" || value === "ps" || value === "en";
}

export function localeMeta(locale: Locale) {
  return LOCALES.find((item) => item.code === locale) ?? LOCALES[0];
}

export type Dictionary = {
  title: string;
  subtitle: string;
  lastUpdated: string;
  languageLabel: string;
  filtersLabel: string;
  marketFilterLabel: string;
  itemFilterLabel: string;
  itemFilterPlaceholder: string;
  pricesLabel: string;
  loading: string;
  loadError: string;
  retry: string;
  emptyNoPrices: string;
  emptyNoMatch: string;
  countLabel: (n: number) => string;
  formLabel: string;
  formHint: string;
  itemLabel: string;
  itemPlaceholder: string;
  priceLabel: string;
  pricePlaceholder: string;
  unitLabel: string;
  unitPlaceholder: string;
  marketLabel: string;
  submit: string;
  submitting: string;
  missingItem: string;
  invalidPrice: string;
  submitSuccess: string;
  submitError: string;
  currency: string;
  marketAll: string;
  herat: string;
  kabul: string;
  unknownMarket: string;
  verifiedSource: string;
  verifiedOn: string;
  userReport: string;
  justNow: string;
  minuteAgo: string;
  hourAgo: string;
  dayAgo: string;
  dayAgoOne: string;
};

export const DICTIONARIES: Record<Locale, Dictionary> = {
  fa: {
    title: "\u0646\u0631\u062e \u0631\u0648\u0632 \u0628\u0627\u0632\u0627\u0631",
    subtitle: "\u0646\u0631\u062e\u200c\u0647\u0627\u06cc \u0627\u0645\u0631\u0648\u0632 \u0628\u0627\u0632\u0627\u0631\u0647\u0627\u06cc \u0647\u0631\u0627\u062a \u0648 \u06a9\u0627\u0628\u0644",
    lastUpdated: "\u0622\u062e\u0631\u06cc\u0646 \u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06cc:",
    languageLabel: "\u0627\u0646\u062a\u062e\u0627\u0628 \u0632\u0628\u0627\u0646",
    filtersLabel: "\u0641\u06cc\u0644\u062a\u0631\u0647\u0627",
    marketFilterLabel: "\u0641\u06cc\u0644\u062a\u0631 \u0628\u0627\u0632\u0627\u0631",
    itemFilterLabel: "\u0641\u06cc\u0644\u062a\u0631 \u0628\u0631 \u0627\u0633\u0627\u0633 \u0642\u0644\u0645",
    itemFilterPlaceholder: "\u0645\u062b\u0644\u0627\u064b \u06af\u0646\u062f\u0645\u060c \u0622\u0631\u062f\u060c \u0628\u0631\u0646\u062c...",
    pricesLabel: "\u0646\u0631\u062e\u200c\u0647\u0627\u06cc \u062b\u0628\u062a\u200c\u0634\u062f\u0647",
    loading: "\u062f\u0631 \u062d\u0627\u0644 \u0628\u0627\u0631\u06af\u06cc\u0631\u06cc \u0646\u0631\u062e\u200c\u0647\u0627...",
    loadError: "\u0628\u0627\u0631\u06af\u06cc\u0631\u06cc \u0646\u0631\u062e\u200c\u0647\u0627 \u0645\u0645\u06a9\u0646 \u0646\u0634\u062f. \u0644\u0637\u0641\u0627\u064b \u062f\u0648\u0628\u0627\u0631\u0647 \u062a\u0644\u0627\u0634 \u06a9\u0646\u06cc\u062f.",
    retry: "\u062a\u0644\u0627\u0634 \u062f\u0648\u0628\u0627\u0631\u0647",
    emptyNoPrices: "\u0647\u0646\u0648\u0632 \u0646\u0631\u062e\u06cc \u062b\u0628\u062a \u0646\u0634\u062f\u0647 \u0627\u0633\u062a. \u0646\u062e\u0633\u062a\u06cc\u0646 \u0646\u0631\u062e \u0631\u0627 \u0634\u0645\u0627 \u062b\u0628\u062a \u06a9\u0646\u06cc\u062f!",
    emptyNoMatch: "\u0646\u0631\u062e\u06cc \u0645\u0637\u0627\u0628\u0642 \u0641\u06cc\u0644\u062a\u0631 \u06cc\u0627\u0641\u062a \u0646\u0634\u062f.",
    countLabel: (n) => `${toDisplayDigits(n, "fa")} \u0642\u0644\u0645`,
    formLabel: "\u062b\u0628\u062a \u0646\u0631\u062e \u062c\u062f\u06cc\u062f",
    formHint: "\u0647\u0631 \u06a9\u0633\u06cc \u0645\u06cc\u200c\u062a\u0648\u0627\u0646\u062f \u0646\u0631\u062e \u0627\u0645\u0631\u0648\u0632 \u0628\u0627\u0632\u0627\u0631 \u0631\u0627 \u062b\u0628\u062a \u06a9\u0646\u062f.",
    itemLabel: "\u0646\u0627\u0645 \u0642\u0644\u0645",
    itemPlaceholder: "\u0645\u062b\u0644\u0627\u064b \u06af\u0646\u062f\u0645",
    priceLabel: "\u0642\u06cc\u0645\u062a (\u0627\u0641\u063a\u0627\u0646\u06cc)",
    pricePlaceholder: "\u0645\u062b\u0644\u0627\u064b \u06f5\u06f0",
    unitLabel: "\u0648\u0627\u062d\u062f",
    unitPlaceholder: "\u0645\u062b\u0644\u0627\u064b \u06a9\u06cc\u0644\u0648\u06af\u0631\u0645",
    marketLabel: "\u0628\u0627\u0632\u0627\u0631",
    submit: "\u062b\u0628\u062a \u0646\u0631\u062e",
    submitting: "\u062f\u0631 \u062d\u0627\u0644 \u062b\u0628\u062a...",
    missingItem: "\u0644\u0637\u0641\u0627\u064b \u0646\u0627\u0645 \u0642\u0644\u0645 \u0631\u0627 \u0648\u0627\u0631\u062f \u06a9\u0646\u06cc\u062f.",
    invalidPrice: "\u0644\u0637\u0641\u0627\u064b \u0642\u06cc\u0645\u062a \u062f\u0631\u0633\u062a\u06cc \u0648\u0627\u0631\u062f \u06a9\u0646\u06cc\u062f.",
    submitSuccess: "\u0646\u0631\u062e \u0634\u0645\u0627 \u062b\u0628\u062a \u0634\u062f. \u0645\u062a\u0634\u06a9\u0631\u0645!",
    submitError: "\u062b\u0628\u062a \u0646\u0631\u062e \u0645\u0645\u06a9\u0646 \u0646\u0634\u062f. \u0644\u0637\u0641\u0627\u064b \u062f\u0648\u0628\u0627\u0631\u0647 \u062a\u0644\u0627\u0634 \u06a9\u0646\u06cc\u062f.",
    currency: "\u0627\u0641\u063a\u0627\u0646\u06cc",
    marketAll: "\u0647\u0645\u0647 \u0628\u0627\u0632\u0627\u0631\u0647\u0627",
    herat: "\u0647\u0631\u0627\u062a",
    kabul: "\u06a9\u0627\u0628\u0644",
    unknownMarket: "\u0628\u0627\u0632\u0627\u0631 \u0646\u0627\u0645\u0634\u062e\u0635",
    verifiedSource: "\u0645\u0646\u0628\u0639 \u062a\u0623\u06cc\u06cc\u062f\u0634\u062f\u0647",
    verifiedOn: "\u062a\u0623\u06cc\u06cc\u062f \u0634\u062f\u0647:",
    userReport: "\u06af\u0632\u0627\u0631\u0634 \u06a9\u0627\u0631\u0628\u0631",
    justNow: "\u0647\u0645\u06cc\u0646 \u062d\u0627\u0644\u0627",
    minuteAgo: "{n} \u062f\u0642\u06cc\u0642\u0647 \u067e\u06cc\u0634",
    hourAgo: "{n} \u0633\u0627\u0639\u062a \u067e\u06cc\u0634",
    dayAgo: "{n} \u0631\u0648\u0632 \u067e\u06cc\u0634",
    dayAgoOne: "{n} \u0631\u0648\u0632 \u067e\u06cc\u0634",
  },
  ps: {
    title: "\u062f \u0646\u0646\u0646\u064a \u0628\u0627\u0632\u0627\u0631 \u0646\u0631\u062e\u0648\u0646\u0647",
    subtitle: "\u062f \u0647\u0631\u0627\u062a \u0627\u0648 \u06a9\u0627\u0628\u0644 \u062f \u0628\u0627\u0632\u0627\u0631\u0648\u0646\u0648 \u062f \u0646\u0646\u0646\u064a\u0648 \u0646\u0631\u062e\u0648\u0646\u0648",
    lastUpdated: "\u0648\u0631\u0648\u0633\u062a\u06cc \u062a\u0627\u0632\u0647 \u06a9\u0648\u0644:",
    languageLabel: "\u0698\u0628\u0647 \u063a\u0648\u0631\u0647 \u06a9\u0693\u0626",
    filtersLabel: "\u0641\u0644\u067c\u0631\u0648\u0646\u0647",
    marketFilterLabel: "\u062f \u0628\u0627\u0632\u0627\u0631 \u0641\u0644\u067c\u0631",
    itemFilterLabel: "\u062f \u062a\u0648\u06a9\u064a \u0641\u0644\u067c\u0631",
    itemFilterPlaceholder: "\u0644\u06a9\u0647 \u063a\u0646\u0645\u060c \u0627\u0648\u0693\u0647\u060c \u0648\u0631\u06cc\u062c\u06d0...",
    pricesLabel: "\u062b\u0628\u062a \u0634\u0648\u064a \u0646\u0631\u062e\u0648\u0646\u0647",
    loading: "\u0646\u0631\u062e\u0648\u0646\u0647 \u0628\u0627\u0631 \u06a9\u06d0\u0696\u064a...",
    loadError: "\u0646\u0631\u062e\u0648\u0646\u0647 \u0628\u0627\u0631 \u0646\u0647 \u0634\u0648\u0644. \u0645\u0647\u0631\u0628\u0627\u0646\u064a \u0648\u06a9\u0693\u0626 \u0628\u06cc\u0627 \u0647\u0685\u0647 \u0648\u06a9\u0693\u0626.",
    retry: "\u0628\u06cc\u0627 \u0647\u0685\u0647",
    emptyNoPrices: "\u062a\u0631 \u0627\u0648\u0633\u0647 \u0647\u06d0\u0685 \u0646\u0631\u062e \u062b\u0628\u062a \u0634\u0648\u06cc \u0646\u0647 \u062f\u06cc. \u0644\u0648\u0645\u0693\u06cc \u0646\u0631\u062e \u062a\u0627\u0633\u0648 \u062b\u0628\u062a \u06a9\u0693\u0626!",
    emptyNoMatch: "\u062f \u0641\u0644\u067c\u0631 \u0633\u0631\u0647 \u0633\u0645 \u0647\u06d0\u0685 \u0646\u0631\u062e \u0648\u0646\u0647 \u0645\u0648\u0646\u062f\u0644 \u0634\u0648.",
    countLabel: (n) => `${toDisplayDigits(n, "ps")} \u062a\u0648\u06a9\u064a`,
    formLabel: "\u0646\u0648\u06cc \u0646\u0631\u062e \u062b\u0628\u062a \u06a9\u0693\u0626",
    formHint: "\u0647\u0631 \u0685\u0648\u06a9 \u06a9\u0648\u0644\u06cc \u0634\u064a \u062f \u0646\u0646\u0646\u064a \u0628\u0627\u0632\u0627\u0631 \u0646\u0631\u062e \u062b\u0628\u062a \u06a9\u0693\u064a.",
    itemLabel: "\u062f \u062a\u0648\u06a9\u064a \u0646\u0648\u0645",
    itemPlaceholder: "\u0644\u06a9\u0647 \u063a\u0646\u0645",
    priceLabel: "\u0646\u0631\u062e (\u0627\u0641\u063a\u0627\u0646\u06cd)",
    pricePlaceholder: "\u0644\u06a9\u0647 \u06f5\u06f0",
    unitLabel: "\u0648\u0627\u062d\u062f",
    unitPlaceholder: "\u0644\u06a9\u0647 \u06a9\u06cc\u0644\u0648\u06ab\u0631\u0627\u0645",
    marketLabel: "\u0628\u0627\u0632\u0627\u0631",
    submit: "\u0646\u0631\u062e \u062b\u0628\u062a \u06a9\u0693\u0626",
    submitting: "\u062b\u0628\u062a \u06a9\u06d0\u0696\u064a...",
    missingItem: "\u0645\u0647\u0631\u0628\u0627\u0646\u064a \u0648\u06a9\u0693\u0626 \u062f \u062a\u0648\u06a9\u064a \u0646\u0648\u0645 \u0648\u0644\u06cc\u06a9\u0626.",
    invalidPrice: "\u0645\u0647\u0631\u0628\u0627\u0646\u064a \u0648\u06a9\u0693\u0626 \u0633\u0645 \u0646\u0631\u062e \u0648\u0644\u06cc\u06a9\u0626.",
    submitSuccess: "\u0633\u062a\u0627\u0633\u0648 \u0646\u0631\u062e \u062b\u0628\u062a \u0634\u0648. \u0645\u0646\u0646\u0647!",
    submitError: "\u0646\u0631\u062e \u062b\u0628\u062a \u0646\u0647 \u0634\u0648. \u0645\u0647\u0631\u0628\u0627\u0646\u064a \u0648\u06a9\u0693\u0626 \u0628\u06cc\u0627 \u0647\u0685\u0647 \u0648\u06a9\u0693\u0626.",
    currency: "\u0627\u0641\u063a\u0627\u0646\u06cd",
    marketAll: "\u067c\u0648\u0644 \u0628\u0627\u0632\u0627\u0631\u0648\u0646\u0647",
    herat: "\u0647\u0631\u0627\u062a",
    kabul: "\u06a9\u0627\u0628\u0644",
    unknownMarket: "\u0646\u0627\u0645\u0639\u0644\u0648\u0645 \u0628\u0627\u0632\u0627\u0631",
    verifiedSource: "\u062a\u0627\u06cc\u06cc\u062f \u0634\u0648\u06d0 \u0633\u0631\u0686\u06cc\u0646\u0647",
    verifiedOn: "\u062a\u0627\u06cc\u06cc\u062f \u0634\u0648\u06cc:",
    userReport: "\u062f \u06a9\u0627\u0631\u0648\u0648\u0646\u06a9\u064a \u0631\u0627\u067e\u0648\u0631",
    justNow: "\u0627\u0648\u0633",
    minuteAgo: "{n} \u062f\u0642\u06cc\u0642\u06d0 \u0645\u062e\u06a9\u06d0",
    hourAgo: "{n} \u0633\u0627\u0639\u062a\u0647 \u0645\u062e\u06a9\u06d0",
    dayAgo: "{n} \u0648\u0631\u0681\u06d0 \u0645\u062e\u06a9\u06d0",
    dayAgoOne: "{n} \u0648\u0631\u0681 \u0645\u062e\u06a9\u06d0",
  },
  en: {
    title: "Today's Market Prices",
    subtitle: "Today's prices in Herat and Kabul markets",
    lastUpdated: "Last updated:",
    languageLabel: "Language",
    filtersLabel: "Filters",
    marketFilterLabel: "Filter by market",
    itemFilterLabel: "Filter by item",
    itemFilterPlaceholder: "e.g. wheat, flour, rice...",
    pricesLabel: "Latest prices",
    loading: "Loading prices...",
    loadError: "Could not load prices. Please try again.",
    retry: "Try again",
    emptyNoPrices: "No prices yet. Be the first to add one!",
    emptyNoMatch: "No prices match your filter.",
    countLabel: (n) => `${n} ${n === 1 ? "item" : "items"}`,
    formLabel: "Submit a price",
    formHint: "Anyone can submit today's market price.",
    itemLabel: "Item",
    itemPlaceholder: "e.g. Wheat",
    priceLabel: "Price (AFN)",
    pricePlaceholder: "e.g. 50",
    unitLabel: "Unit",
    unitPlaceholder: "e.g. kg",
    marketLabel: "Market",
    submit: "Submit price",
    submitting: "Submitting...",
    missingItem: "Please enter the item name.",
    invalidPrice: "Please enter a valid price.",
    submitSuccess: "Your price has been submitted. Thank you!",
    submitError: "Could not submit the price. Please try again.",
    currency: "AFN",
    marketAll: "All markets",
    herat: "Herat",
    kabul: "Kabul",
    unknownMarket: "Unknown market",
    verifiedSource: "Verified source",
    verifiedOn: "Verified:",
    userReport: "User report",
    justNow: "just now",
    minuteAgo: "{n} min ago",
    hourAgo: "{n} hr ago",
    dayAgo: "{n} days ago",
    dayAgoOne: "{n} day ago",
  },
};

const PERSIAN_DIGITS = ["\u06f0", "\u06f1", "\u06f2", "\u06f3", "\u06f4", "\u06f5", "\u06f6", "\u06f7", "\u06f8", "\u06f9"];
const ARABIC_DIGITS = ["\u0660", "\u0661", "\u0662", "\u0663", "\u0664", "\u0665", "\u0666", "\u0667", "\u0668", "\u0669"];

export function toDisplayDigits(value: string | number, locale: Locale): string {
  const text = String(value);
  if (locale === "en") return text;
  return text.replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

export function toLatinDigits(value: string): string {
  return value
    .replace(/[\u06f0-\u06f9]/g, (digit) => String(PERSIAN_DIGITS.indexOf(digit)))
    .replace(/[\u0660-\u0669]/g, (digit) => String(ARABIC_DIGITS.indexOf(digit)));
}

export function formatPrice(price: number, locale: Locale): string {
  const formatted = Number(price).toLocaleString("en-US", {
    maximumFractionDigits: 2,
  });
  return toDisplayDigits(formatted, locale);
}

export function relativeTime(
  iso: string,
  locale: Locale,
  now = Date.now()
): string {
  const timestamp = new Date(iso).getTime();
  if (Number.isNaN(timestamp)) return "";
  const seconds = Math.max(0, Math.floor((now - timestamp) / 1000));
  const dict = DICTIONARIES[locale];
  const digits = (n: number) => toDisplayDigits(n, locale);

  if (seconds < 60) return dict.justNow;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return dict.minuteAgo.replace("{n}", digits(minutes));
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return dict.hourAgo.replace("{n}", digits(hours));
  const days = Math.floor(hours / 24);
  return (days === 1 ? dict.dayAgoOne : dict.dayAgo).replace(
    "{n}",
    digits(days)
  );
}
