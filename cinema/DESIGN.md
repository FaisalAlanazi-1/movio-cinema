# MOVIO Cinema reference lock

Direct implementation authorized by the user, with routine design decisions delegated to the designer.

## Direction
Black cinema storefront / white daytime storefront. Custom MOVIO wordmark and film-frame M icon. Compact cinematic still with a title occupying a broad column, then two dense, independently moving six-film poster rails. Photography carries color; monochrome controls establish booking hierarchy. Tajawal OFL Arabic and system sans English, local fonts. Muvi source declares co-head-line-corp regular/bold and co-head-line-trial font URLs in both Arabic and English HTML. No license for reuse was established, so those proprietary files are not copied.

## Evidence and decisions
- Muvi Arabic homepage, official English film-detail pages and official iOS app screenshots: location selection, poster dominance, compact showtime controls, persistent booking context. Preserve this practical hierarchy, use original black/white visual identity and layout. Web reader returns 403 but direct public HTML is available; official app screenshots cached in work/muvi-reference-*.png.
- Reel Saudi food ordering: location chosen before menu. Dedicated branch selector on food page; reuse booking branch.
- Muvi U Walk Ninja menu: real photographed combos, popcorn, nachos, hot food, slush, sides; separate solo and sharing choices. Adapt variety and photos, with independently authored names/options and explicitly simulated prices.
- Refero bundled typography and motion guides: short functional transitions, stable readable labels, focus/hover pauses, reduced motion. Prior live Refero searches returned NO_SUBSCRIPTION; official user references are the visual target.

## Journey lock
Movie → cinema/date/time → seats → food (skip visible) → review/simulated pay → ticket and optional pickup. Branch changes clear branch-specific food and seats with explanation; date/time changes clear seats. Language/theme never alter booking. Direct menu cart can join a later movie booking. No real orders/payments.

## Verification target
Desktop and phone, Arabic RTL / English LTR, black / white. Every action family and product category, both confirmation variants, QR contents, back/edit/invalidation, preference persistence, catalog arrows/pause/keyboard/reduced motion. Home and menu screenshots.

## v2 update (2026-11-29)
- **References reviewed:** muvi AR homepage (Now Showing / Coming Soon tabs, "book now" banners, city selector), muvi iOS listing (no F&B pre-order in developer description), Reel KSA food page (branch chosen first, then menu), muvi U Walk menu on ananinja (combos, popcorn, nachos, hot food, beverages, sides). Cinemark and AMC returned HTTP 403, so they were not used.
- **Color roles:** `--bg` black / white, `--panel`, `--line`, `--text`, `--muted`; one accent `--accent` (#e50914 dark, #c4000f light) reserved for the primary booking action, the current step and section markers.
- **Typography:** Tajawal (SIL OFL, local files in assets/) for Arabic UI; English film titles in Arial/Helvetica system sans, forced LTR. muvi's declared co-headline faces are proprietary and were not reused.
- **Landing:** full-bleed hero (catalog film), Now Showing row (runtime announced) and Coming Soon row (runtime not yet announced; prototype grouping, not muvi's live status), Food & Drinks band with order → pay → pick up, footer carrying the single prototype disclaimer.
- **Journey stepper:** Movie → Showtime → Seats → Food & Drinks → Review & pay → Ticket; completed steps are links; primary button names the next step.
- **Motion:** 0.8s hero entrance, poster-row drift with pause on hover/focus/touch plus an explicit pause button; disabled under prefers-reduced-motion.
- **Performance:** all posters and food photos served as resized WebP from assets/opt (≈1 MB vs 8.4 MB) and lazy-loaded below the hero.

## v3 update (2026-11-29)
- Reference screenshots supplied by the user (Pathé FR homepage) informed: full-bleed hero with header over image, a "Where?" cinema picker overlapping the hero, edge rows of posters with titles only, and progress-bar slide indicators. Patterns were adapted, not copied: MOVIO uses an amber accent (#f5b301), its own wordmark and a blurred-poster backdrop for films without a landscape still.
- Accent: amber #f5b301 with #111 text (dark and light). In light theme, accent used as text switches to #8a5a00 for contrast.
- English type: Inter Tight (SIL OFL 1.1, Google Fonts) for UI and film titles; Arabic: Tajawal (SIL OFL, local).
- Hero: four featured films, 7s autoplay with progress bars, crossfade plus slow scale; pauses on hover/focus and via the pause button; swipe and arrow keys; off under reduced motion; inactive slides are inert.
- Coming Soon now uses an explicit `status` field. Only Dune: Part Three is marked (release date 18 Dec 2026, after the prototype date). Everything else is shown as Now Showing in this prototype.
- Cinemas page: replaced decorative seat glyphs with a ticket price, the pickup counter and two actions (book here / browse menu).

## v4 poster rows (2026-11-29)
- Rows now drift continuously in one direction (28 px/s, requestAnimationFrame) as a seamless loop: the film set is rendered twice, with the second copy inert and aria-hidden, and scroll position wraps by one set width. This replaces the old back-and-forth ping-pong.
- The rows pause on hover, focus and touch, for 15 s after a manual arrow press, with the explicit hero pause button, and fully under prefers-reduced-motion (WCAG 2.2.2 Pause, Stop, Hide).
- Spotlight: the hovered or focused card scales to 1.1 with an amber ring and the "Book now" bar slides up, while neighbours fade to 45% and desaturate. Disabled on touch-only devices and under reduced motion.
- The entry stagger runs once per session (the `seen` class) so language/theme switches do not replay it.

## v5 poster rows: spotlight paging (2026-11-29)
- Replaces the v4 continuous drift. Rows page forward one card every 3.6 s (one direction only, smooth glide, rows staggered by 0.6 s) and loop seamlessly.
- The animation is driven by the scroll position: each card gets --f (0 at the rail edge, 1 at the rail centre). Scale runs 0.86 → 1.06, opacity 0.42 → 1 and saturation 0.55 → 1, so the centre poster grows into a spotlight (amber ring, "Book now" bar, amber title) as the row moves. Manual swipes and arrows animate the same way.
- Inspiration: Netflix rows (paged movement plus card expansion), and cinema sites that feature one poster at a time (Pathé, VOX, muvi). Hover/focus still lifts any card to full size.
- Pauses on hover, focus and touch, for 15 s after an arrow press, with the pause button, and under reduced motion (where all cards render at full size and opacity).

## v6 correction (2026-11-29)
- User feedback: the v5 shrinking/fading/desaturated neighbours looked wrong. Every card now stays full size, full colour and full opacity. Only the centre card (or the hovered/focused one) lifts to 1.06 with a soft shadow; no ring, no forced button, no colour change. Paging (one card per 3.6 s, one direction, seamless loop) is unchanged.

## v7 fixes (2026-11-29)
- Unclickable cards: the loop copies were `inert`, and after one lap the visible cards are copies. Copies are now aria-hidden with tabindex=-1 but stay clickable. Verified 24/24 visible posters hit-test to their own Book action.
- Shaking/stalls: the loop wrap ran inside the scroll handler and fought the smooth scroll. Wrapping now happens only when the rail is at rest (140 ms after scrolling stops) and right before each step. The featured card is a single nearest-to-centre card chosen at rest. 12 s trace: 0 backward frames across the wrap.
- Title and genre text are centred under each poster.

## v8 (2026-11-29)
- The next card is raised at the moment each step starts, in sync with the glide, instead of after the row stops.
- Stronger, clearly visible shadow under the raised card (layered drop shadow in light theme; drop shadow plus a faint rim glow in dark). Extra bottom padding in the row so the shadow is not clipped.

## v9 smooth glide (2026-11-29)
- Replaced native smooth scrolling (short, abrupt curve) with a custom requestAnimationFrame glide: easeInOutCubic over 1.1 s per one-card step, and 0.9 s for arrow presses. Speed builds gently and settles gently.
- The card lift and shadow use the same curve and duration, so growth and movement stay in sync. Hover still reacts in 0.45 s.
- Measured over 8 s: the speed changes by at most 4 px per frame (no abrupt changes), with a peak of about 10 px per frame and no backward frames.

## Food menu review (2026-11-29)
- Checked against muvi U Walk listing (ananinja, retrieved 2026-11-29): all 32 remaining items exist on muvi menu, including six hot-dog items. Removed "Chocolate bar" (not on muvi menu). Prices now match the listing (e.g. Nachos Solo Combo 73, Salt Popcorn 27, Hot Dog 27, Soda 22, Water 8 SAR); invented portion names ("for two/four") replaced with muvi sizes (small/medium).
- VOX Cinemas KSA/UAE food pages timed out on fetch, so no VOX items were added; using another chain menu under a muvi proposal would also mix brands.
- Landing food promo now shows mixed popcorn instead of the hot dog combo.
- Added 5 VOX-benchmarked hot-food items (snack box 29, chicken quesadilla 39, beef cheeseburger 32, chicken burger 28, dynamite shrimp 34 SAR) using unbranded product photos cropped from the user-supplied VOX KSA menu screenshot. VOX combo and kids-meal images were not used because they carry the VOX logo; chicken popcorn was already on the menu from muvi.
- 2026-11-29: All hot-dog items and images removed from the site at the user's request (Hot dog combo, Hot dog box, Classic, Potato stick, Dynamite, Chilli cheese). Do not re-add.

## Food-first journey (2026-11-29)
- Problem: ordering food with no film showed a notice that collided with the transparent home header and gave no next step.
- Now: "Choose a film" on the food page returns home and scrolls to the films. A floating bar on Home/Cinemas shows the saved order (items, total, cinema) with "Edit order" and "Choose a film". Picking a film keeps the cart: branch preselected, food carried into step 4, total includes it.
- If seats are already chosen, the same bar becomes "Booking in progress" with poster, seats, total and Resume. This fixes phones, where the header Resume button is hidden.
- Any other home notices float as a toast below the header.

## My bookings (2026-11-29)
- New page "My bookings" (header + footer nav, #orders). Every simulated payment saves a record (film, cinema, date/time, seats, food lines, ticket/food/total, pickup status, booked-at) to localStorage on this device only, newest first, max 30.
- Grouped Upcoming / Past by screening date. Each card shows poster, status tags (Upcoming/Past, Ticket only or Preparing/Ready/Collected), details, total, and "View ticket", which expands the ticket QR, food pickup QR, food lines, pickup instruction and price breakdown.
- Empty state with a Browse movies action. "Clear history" asks for confirmation first. Pickup status changes on the confirmation screen are synced to the record.
- Limitation for the report: history is per browser/device (no accounts or server); it is a prototype of the concept.
