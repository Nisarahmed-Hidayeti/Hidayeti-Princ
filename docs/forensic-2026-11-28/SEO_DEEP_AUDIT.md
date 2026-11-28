# Forensic SEO audit — 28 November 2026

## Scope and evidence

The baseline is GitHub commit `9d399b4` and the matching live Netlify site at https://hidayetipirinc.com. This is a static bilingual catalogue with five products, a wholesale page, a public local catalogue editor and an error page. There are eight indexable canonical pages. Contact, company and catalogue areas are homepage anchors. There are no separate legal, category, blog, checkout or order-confirmation pages in the source or discovered links.

A Python crawler seeded from the sitemap and every repository HTML file fetched ten public HTML paths and 53 distinct asset/status paths. It discovered no additional HTML routes through internal links. All eight canonicals returned 200, self-canonicalized and appeared in the sitemap. The public editor is noindex. The direct error file is noindex. An unknown route returns a real 404. Explicit index and slashless variants resolve to canonical directory URLs. HTTP and www variants resolve to the HTTPS apex.

The CSV records exact metadata, main text, headings, links in and out, image attributes, structured data, rendering risks and evidence for every audited HTML page plus redirect and missing-page samples. Source and raw crawl captures are kept in the workspace. Asset fetches used a Googlebot-Image user-agent and returned no unexpected 4xx responses.

## Findings by severity

| Severity | Evidence and impact | Action |
|---|---|---|
| High business priority | URL Inspection confirms the homepage indexed, while all seven other canonicals remain outside Google's index. The Pages report last updated 23 November lists seven discovered URLs with no last crawl. This does not prove a technical blocker. | Keep accessible pages and valid sitemap. Improve actual product utility and verified seller facts. Check live URL inspection once and request a crawl if it has not been requested. |
| High content priority | Product pages had only about 580–587 characters of main text in initial HTML, mostly shared inquiry and link copy. Actual product facts are limited to family, Basmati category, pack weight and artwork. | Added exact per-pack arithmetic, explicit pack inquiry and selected-pack wholesale drafts. Owner confirmation is needed for technical product differences and authentic labels. |
| Medium accessibility | Mobile PSI flags footer email/back-to-top touch targets. Mobile and desktop flag floating WhatsApp text contrast. | Enlarged those targets to at least 44 px and used white on #176335, a contrast ratio above 7:1. Added spacing for related links. |
| Medium content accuracy | JavaScript changed the Turkish brand card from products to manufacturer. English body also asserted manufacturer without verified business evidence. Another sentence described how the owner could update website data. | Replaced those assertions with catalogue/product wording in initial HTML and translations. Registered product names remain as recorded. |
| Medium discovery usability | Case folding left Turkish dotless ı distinct from i. ASCII `buhari` failed to match Buharı. | Normalized accents and Turkish i variants. Browser checks match all three Buharı packs. |
| Medium measurement | Optional GA4 config is empty. No live visitor or click measurement is active. | Existing consent-gated code retained. Owner activation and privacy approval remain. Clicks are distinguished from confirmed leads and sales. |
| Medium trust | Seller phone and email are public, while legal entity details, real address, delivery coverage, minimums, support terms and product handling information remain unverified. | Owner fact request. Avoid invented policies or credentials. |
| Low technical maintenance | Important pages already expose static content and schema; homepage cards are JavaScript enhanced. Initial links survive script failure. | No framework migration. Preserve existing animations. |
| Low image delivery | Mobile PSI estimates image delivery savings, while measured LCP and CLS are already good in this run. | Existing optimized variants retained. Obtain approved photography before changing source artwork. No score-driven visual rewrite. |

## Schema and indexing

WebSite and Organization are present on the two homepages. Product and BreadcrumbList are present on detail pages. The wholesale page has BreadcrumbList. JSON-LD parses on all routes. Product names, image references and pack weights derive from the catalogue. Product markup without a real Offer, review or aggregate rating is descriptive and does not qualify for Google Product snippets. No offer or review data was invented. [Google Product requirements](https://developers.google.com/search/docs/appearance/structured-data/product-snippet)

All canonicals have crawlable HTML links and incoming links. There are no orphaned indexable pages in the discovered graph. The sitemap omits lastmod because no reliable meaningful-change date is stored. Three redirect URLs excluded by Google are expected aliases. A sitemap supports discovery without guaranteeing indexing. [Google link guidance](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) · [Google crawling and indexing FAQ](https://developers.google.com/search/help/crawling-index-faq)

The favicon, ICO, Apple icon and web manifest are public, return image/manifest MIME types and are allowed by robots. Homepage favicon is a 96 × 96 PNG derived from the existing rice symbol. The site identity is Hidayeti Pirinç. Product labels preserve Prinç/Buharı catalogue spelling.

## Performance baseline

The API returned quota exceeded, but the PageSpeed website completed a real homepage run at 22:30 Europe/Istanbul on 28 November. Lighthouse 13.6.0, HeadlessChromium 157. This is a single laboratory observation.

| Device | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS | Speed Index |
|---|---|---|---|---|---|---|---|---|---|
| Emulated Moto G Power / slow 4G | 98 | 93 | 100 | 100 | 0.9 s | 1.5 s | 20 ms | 0 | 4.2 s |
| Emulated Desktop / custom throttling | 100 | 96 | 100 | 100 | 0.2 s | 0.3 s | 0 ms | 0 | 0.8 s |

[PageSpeed report](https://pagespeed.web.dev/analysis/https-hidayetipirinc-com/jf8phw5br8iild8x6l40oh?form_factor=mobile)

Search Console has insufficient Core Web Vitals field data for either device. INP was not measured. Page-specific Lighthouse runs were not made for all product pages. Every canonical was checked in a fully loaded 390 px browser and had no horizontal overflow. The original entrance animation keeps early content temporarily transparent by user request. That can influence paint and perceived-speed metrics even with compositor-friendly motion.

## Google ranking baseline

# Google performance evidence

Authenticated Search Console export on 28 November 2026. Web search, Türkiye, selected last three months. Available daily rows run 11–26 November. Total 3 clicks / 8 impressions / 37.5% CTR / average position 2.5. The query, landing-page and appearance export tables contain headers only. Branded/non-branded splits and query opportunities cannot be established.

| Date | Clicks | Impressions | CTR | Position |
|---|---|---|---|---|
| 2026-11-11 | 0 | 0 |  |  |
| 2026-11-12 | 0 | 0 |  |  |
| 2026-11-13 | 0 | 1 | 0% | 1 |
| 2026-11-14 | 0 | 0 |  |  |
| 2026-11-15 | 0 | 0 |  |  |
| 2026-11-16 | 0 | 0 |  |  |
| 2026-11-17 | 1 | 3 | 33.33% | 2 |
| 2026-11-18 | 1 | 2 | 50% | 1 |
| 2026-11-19 | 0 | 0 |  |  |
| 2026-11-20 | 0 | 0 |  |  |
| 2026-11-21 | 0 | 0 |  |  |
| 2026-11-22 | 0 | 0 |  |  |
| 2026-11-23 | 0 | 0 |  |  |
| 2026-11-24 | 1 | 2 | 50% | 5.5 |
| 2026-11-25 | 0 | 0 |  |  |
| 2026-11-26 | 0 | 0 |  |  |

Device export contains mobile 3 clicks / 7 impressions / 42.86% CTR / position 2.71 and desktop 0 clicks / 1 impression / 0% CTR / position 1. These eight impressions cannot establish broad commercial visibility. No query-level near-page-one or weak-CTR opportunity can be demonstrated from empty query rows. Average position is an aggregated Search Console metric.

Fresh URL Inspection on 28 November confirms the homepage indexed and HTTPS. English and Buharı 10 kg show discovered, not indexed. The wholesale page and the other four product reports show unknown to Google. The aggregate Pages report last updated 23 November lists all seven as discovered. Both observations are retained because Search Console reports can differ by date and processing stage. No excluded page is claimed indexed.

## Lead measurement and authority

Record weekly aggregate counts for incoming WhatsApp messages, qualified quotes and confirmed orders, grouped by product and customer type. Define a qualified wholesale lead using real product need, quantity and serviceable delivery area. Preserve a source attribution question in the private inquiry workflow. Never transmit the message, name, phone or delivery address into GA4.

Ask actual suppliers or distributors for a genuine catalogue reference and website link only where the relationship exists. Confirm legal business identity and applicable buyer-facing terms before adding authoritative directory profiles. Use original approved package photographs and answers drawn from actual customer questions. A paid Search test is an optional future channel with owner-approved spend and qualified-lead measurement, separate from organic indexing.


## Follow-up validation

The first deployed follow-up lab run at 22:41 showed mobile performance 97, accessibility 96, LCP 1.5 s, TBT 0 ms and CLS 0. Desktop remained performance 100, accessibility 96, LCP 0.3 s and CLS 0. These are separate runs with normal variation. The small touch-target warning was gone. Additional contrast flags on the header contact action and nested footer text prompted the final color refinements. [Follow-up lab report](https://pagespeed.web.dev/analysis/https-hidayetipirinc-com/p2n5sz6rpd0j1jphrkhiny?form_factor=mobile)

Post-release desktop checks passed on all eight canonical pages with zero horizontal overflow and no broken loaded images. Mobile production layout was observed earlier in the session at 390 px. During a later production recheck the browser viewport override stopped applying and the measured width was 1280 px, so that later attempt is not counted as a new mobile test. The independent mobile Lighthouse run is device-emulated. No product-page field INP is claimed.
