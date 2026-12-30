# BazaarPrice AFG — Price record fill-in template

Copy `prices-fill-template.json`, fill in one object per row inside `records`, and save it as `data/prices.json`.

| Field | What to put | Example format |
| --- | --- | --- |
| `source` (top level) | Name of the report/source for the whole file | `WFP Food Prices & Food Insecurity Report (ReliefWeb) and TOLOnews` |
| `last_verified` (top level) | Date you checked these prices | `2026-12-30` |
| `item` | Item name | `Wheat flour (high quality)` |
| `unit` | Price unit | `AFN/kg`, `AFN/16L` |
| `price` | Number only, no currency text | `31`, `57.5` |
| `market` | Market name | `Kabul` or `Herat` |
| `date` | Month/date the price applies to | `2026-11`, `2026-05` |
| `source` (per record) | Full real `https://` link to the report | `https://reliefweb.int/...` |
| `last_verified` (per record) | Date you verified this record | `2026-12-30` |

Rules: every record needs a real `https://` source link, no login or personal data, and no invented numbers. Keep `data/prices.json` under 32 KB.
