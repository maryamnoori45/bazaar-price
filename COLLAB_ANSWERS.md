# COLLAB Answers — BazaarPrice AFG & PowerCheck AFG

## BazaarPrice AFG

Live app: https://bazaarprice-afg-multilang-63.vercel.app

### Smallest next improvement

نمایش «زمان آخرین تایید قیمت» و تعداد افرادی که یک قیمت را تایید کرده‌اند تا مشخص شود قیمت واقعی و به‌روز است.

(Smallest next step: show last verified time and confirmation count for each price.)

### Agentic service

ایجنت می‌پرسد: «نرخ امروز دلار یا آرد در هرات چند است؟» و API در /api/prices با JSON شامل item, price, unit, market, updated_at جواب می‌دهد.

(API /api/prices answers: "What is today's price of USD or wheat in Herat?" returning item, price, unit, market, updated_at.)

### Collaboration

PowerCheck AFG می‌تواند درباره قطعی برق منطقه به BazaarPrice اطلاع دهد تا قیمت‌های آن منطقه به‌عنوان «قدیمی/نیاز به تایید» علامت بخورند. همچنین BazaarAI و ShopPilot می‌توانند از /api/prices استفاده کنند.

(PowerCheck informs BazaarPrice about outages so prices are marked stale; BazaarAI and ShopPilot can consume /api/prices.)

### Outside Afghanistan

فارسی‌زبانان، پشتوزبانان، انگلیسی‌زبانان و دیاسپورای افغان که می‌خواهند نرخ بازار افغانستان را دنبال کنند.

(Persian, Pashto, English speakers and Afghan diaspora following Afghan market prices.)

### Missing / not real yet

داده‌ها فعلاً توسط کاربران ثبت می‌شود و منبع رسمی متصل ندارد؛ بنابراین قیمت‌ها ممکن است ناقص یا با تاخیر باشند و نیاز به زمان آخرین ثبت و هشدار کهنگی دارد.

(User-submitted data with no official source yet; needs last-updated timestamp and stale warning.)

### BazaarPrice specific question

**How does an agent know a price is new? And how does it know the price is from a person, not a guess?**

پاسخ: با فیلد created_at و ترتیب زمانی، قیمت جدید مشخص می‌شود. ثبت قیمت با market و unit انجام می‌شود و فعلاً داده «گزارش کاربر» است نه نرخ رسمی؛ در آینده تعداد تاییدکنندگان و اعتبار ثبت‌کننده اضافه می‌شود.

(An agent knows a price is new from the `created_at` field and time ordering. Prices are submitted with `market` and `unit`, and the data is currently a user report, not an official rate; confirmer count and submitter reputation will be added later.)

### Chosen small idea for BazaarPrice

اضافه کردن «زمان آخرین به‌روزرسانی + نشانگر کهنگی/نامعلوم» کنار قیمت‌ها.

(Add "last updated time + stale/unknown indicator" next to prices.)

---

## PowerCheck AFG

Live app: https://powercheck-afg-outages-47.vercel.app

### Smallest next improvement

نمایش «آخرین زمان گزارش» برای هر منطقه و هشدار خودکار وقتی گزارش قدیمی شده است.

(Show last report time per area and automatic stale warning.)

### Agentic service

ایجنت می‌پرسد: «امروز برق یا آب منطقه فلان از چه ساعتی تا چه ساعتی قطع است و دلیلش چیست؟» و API در /api/status با JSON شامل area, utility, active, start_time, end_time, hours, reason جواب می‌دهد.

(API /api/status answers: "When is power or water out in area X and why?" returning area, utility, active, start_time, end_time, hours, reason.)

### Collaboration

BazaarPrice می‌تواند از PowerCheck برای تشخیص کهنگی قیمت‌ها در زمان قطعی برق استفاده کند؛ اپ‌های خدماتی و برنامه‌ریزی هم می‌توانند از /api/status استفاده کنند.

(BazaarPrice can use PowerCheck to mark prices stale during outages; service and planning apps can use /api/status.)

### Outside Afghanistan

فارسی‌زبانان، پشتوزبانان و انگلیسی‌زبانان و دیاسپورای افغان که وضعیت خدمات محله‌های افغانستان را دنبال می‌کنند.

(Persian, Pashto, English speakers and Afghan diaspora following neighborhood utility status.)

### Missing / not real yet

گزارش‌ها فعلاً توسط کاربران بدون لاگین ثبت می‌شود و منبع رسمی ندارد؛ باید هشدار کهنگی و وضعیت «نامعلوم» نمایش داده شود.

(User-submitted reports without official source; needs stale warning and "unknown" status.)

### PowerCheck specific question

**How old is safe? After how many hours should the app say "we do not know"?**

پاسخ: برای برق اگر آخرین گزارش بیش از ۶ تا ۱۲ ساعت قدیمی باشد و برای آب بیش از ۲۴ ساعت، اپ باید وضعیت «نامعلوم / نیاز به به‌روزرسانی» نشان دهد.

(For power, if the last report is older than 6–12 hours, and for water older than 24 hours, the app should show "unknown / needs update".)

### Chosen small idea for PowerCheck

اضافه کردن «زمان آخرین به‌روزرسانی + نشانگر کهنگی/نامعلوم» و نمایش «وضعیت نامعلوم» برای گزارش‌های قدیمی.

(Add "last updated time + stale/unknown indicator" and show "unknown status" for old reports.)
