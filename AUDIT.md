# tokrv.net — site audit (crawled 2026-11-30)

Audit of the WordPress site at https://tokrv.net/ before the React rebuild. Everything below was observed in
the crawl kept in `_migration/` (raw HTML locally; the content snapshot, media archive and media library list
are committed).

## 1. Inventory

| | |
|---|---|
| Platform | WordPress 7.1.5, theme **Hello Elementor**, **Elementor 4.2.3 + Elementor Pro** page builder |
| Plugins seen in page source | Elementor, Elementor Pro, Google Site Kit 1.192.0 (Google tag `GT-WBTXVD6`), One Click Accessibility (pojo-accessibility) |
| Hosting | Behind Cloudflare; origin responds in ~1 s; caching disabled for HTML (`no-cache, no-store`) |
| Pages (sitemap) | 7 — `/`, `/activities/`, `/resort-map/`, `/reservation-policy/`, `/gallery-2/`, `/contact-us/`, `/about-us/` |
| Posts | none |
| Media library | 181 items: 138 JPEG, 38 PNG, 1 WebP, **3 MP4 videos**, 1 Lottie JSON (star animation) |
| Media used on pages | ~60 images, 1 video (home hero), the Lottie stars |
| Online booking | BookMySites — `tok.bookmysites.com/widget/map_availability` |

All 176 original files (everything in the media library plus every resized variant and Elementor crop
referenced by a page) were downloaded at full size to `_migration/originals/` (195 MB). Elementor's own editor
screenshots (`elementor/screenshots/…`) were skipped — they are not site media.

## 2. Content structure (kept verbatim in the rebuild)

| Page | H1 | H2 | H3 | Paragraphs / list items | Images | Other |
|---|---|---|---|---|---|---|
| Home | 1 | 8 | – | 6 | 4 | hero background video, 3 Google reviews carousel, Lottie stars |
| About Us | – | 2 | – | 9 (+1 quote) | 1 + 3-image header slideshow | |
| Activities | – | 2 | – | 8 list items | 4 + header | |
| Reservation Policy | – | 9 | – | 23 | header | |
| Gallery | – | 2 | – | – | 40 (lightbox) + 4-image header slideshow | |
| Resort Map | – | 2 | – | – | 3-image header slideshow | BookMySites iframe |
| Contact Us | – | 5 | 5 | – | 3-image header slideshow | Elementor form (Name, Email, Message), Google map |

Header: top bar ("Book your cabins reservations early!", "Book Now to claim discount!"), both phone numbers,
email, Facebook, 7-item menu, Book Now. Footer: Contact Us, phones, email, directions, Facebook, three
membership badges (OHI, ACOA, RVing USA), copyright.

## 3. Findings

### SEO
- **No meta descriptions** on any page. *(Rebuild: written for every page from the site's own copy.)*
- **Inner pages have no H1** — each page title is an H2. Heading levels are kept as published so content
  checks match; changing the page-title H2s to H1s is a one-line change per page if wanted.
- Page `<title>`s end in a stray `", "` ("About Us – TOK AK RV VILLAGE CAMPGROUND & CABINS, "). *(Rebuild: trimmed.)*
- No structured data. *(Rebuild: schema.org `Campground` with address, geo, phones, amenities and reviews.)*
- 4 images have no alt text (home cards, About portrait). *(Rebuild: alt text added where it was empty and the subject is clear.)*
- The gallery lives at `/gallery-2/` (WordPress slug collision). *(Rebuild: same URL kept so links/search results keep working.)*

### Performance
- The home hero video `MAX_0037.mp4` is **104 MB at 20 Mbit/s**, served to every visitor including phones.
  *(Rebuild: 20 MB 1080p for desktop, 5.5 MB 720p for phones, poster image first, plays only while on screen.)*
- Images are served as original JPEG/PNG at up to 2560 px. *(Rebuild: WebP, 2000 px max + 760 px mobile copies, lazy-loaded — 27.6 MB total for all 170+ images.)*
- HTML is 73–110 KB per page with Elementor + jQuery + Swiper + Lottie scripts on every page.

### Broken / inconsistent items (content kept as is — owner to decide)
1. **Header phone link bug:** the "(907) 883-5877" link in the header dials `(800) 478-5878`. *(Rebuild: each number dials itself.)*
2. **Stale booking link:** the home "SITE & CABIN RATES → Read More" button opens a BookMySites search for
   **2022-09-12 → 2022-09-13**. *(Rebuild: points to the live availability map instead.)*
3. **"Click on Resort Map to Download"** — the Resort Map page has no map image to click, only the booking
   iframe. The 2025 map is in the media library (attached to that page). *(Rebuild: map shown and downloadable as the full-resolution JPG, plus the live availability iframe.)*
4. Pull-through count differs: home says "over **100** pull-throughs", About says "over **142** pull-throughs"
   and "increased the number of sites (now **142**)".
5. Cancellation policy has a gap: 30+ days → 90 % refund, "within 21 days" → 50 %, but **22–29 days** is not covered.
6. Site-wide **"We are closed for 2026"** notice on the home page; top bar still says "Book Now to claim discount!".
7. Copyright year reads **2025**.
8. Typos as published: "Alaska'**S** Finest", "accom**o**dating" (review), "Photo**both**" (gallery caption),
   "**Telin** National Wildlife Refuge" (image alt; the text correctly says Tetlin), "Jernigan’s" used as a plural.
9. Two of the three videos in the media library (`tok-rv-2.mp4-1080p-2.mp4` park tour, aurora time-lapse) are not
   used on any page. *(Rebuild: the tour is on About Us, the aurora loop on the home "Local Activities" card.)*
10. Media library carries leftover theme demo files (`home_tour_photo_1.jpg`, `home_travel_insurance1.jpg`,
    `revslider/travel/*`, placeholders). Archived, not shown.

### Security / privacy (quick external check)
- `wp-json/wp/v2/users` returns 401 (user enumeration blocked) ✓
- `xmlrpc.php` connection refused (blocked at the edge) ✓
- HSTS, X-Frame-Options, nosniff, referrer policy set ✓
- Email addresses are obfuscated by Cloudflare email protection (they show as "[email protected]" to non-JS crawlers).
- No private documents found in the public media library.

## 4. What the rebuild changes (design only)

Same URLs, headings (same levels), paragraphs, images, captions and videos — verified automatically on every
build (`npm run verify:content`, 151 original items). New: React 19 + Vite 8 static prerendered site, smooth
scrolling, scroll-linked animations (video hero that recedes on scroll, pinned horizontal feature cards,
road-trip route line on Activities, sticky policy tabs, masonry gallery with lightbox), mobile menu,
accessibility toolbar (replaces the plugin), self-hosted fonts and media, no WordPress/jQuery.

## 5. Open items for go-live
- Contact form endpoint (`VITE_CONTACT_FORM_ENDPOINT`): until set, "Send Email" opens the visitor's mail app to camp@tokrv.net.
- Google tag (`VITE_GTAG_ID=GT-WBTXVD6`): off in the review build so it doesn't count test traffic.
- Point the tokrv.net DNS at GitHub Pages (or any static host) when approved; the build then serves from `/`.
- Owner decisions on §3 items 4–8.
