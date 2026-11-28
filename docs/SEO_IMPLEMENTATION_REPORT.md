# Hidayeti Pirinç SEO implementation

Production release `c6eee9d` was verified on 12 November 2026. Netlify deploys the static storefront from GitHub `main`. The site serves HTML, CSS, and JavaScript directly. This release retains the existing animation script, stylesheet, product records, catalogue editor, filters, product dialogs, and inquiry channel. [Release commit](https://github.com/Nisarahmed-Hidayeti/Hidayeti-Princ/commit/c6eee9da007fcd2957a60706faab840c59b24370)

## Initial audit

| Severity | Finding | Resolution |
|---|---|---|
| High | The production sitemap returned 404. Robots allowed crawling but listed no sitemap. | Published a generated sitemap for eight canonical URLs and added the sitemap reference to robots. |
| High | Initial catalogue HTML had an empty product grid. Product details appeared in JavaScript dialogs and lacked individual URLs. | Added HTML catalogue links and five standalone product pages generated from the existing catalogue. Kept the interactive grid and dialogs. |
| High | The established wholesale inquiry path had no dedicated crawlable page. | Published a Turkish wholesale page linked from the existing storefront. Added a WhatsApp quote draft using the verified number. |
| Medium | No canonical or hreflang tags. Both explicit index files returned 200 alongside their directory equivalents. | Added canonical URLs and reciprocal Turkish and English homepage alternates. Redirected the explicit index files to their directory URLs with 301 responses. |
| Medium | English metadata existed, but significant raw body text was Turkish until JavaScript ran. | Prepopulated the English content from the site's existing translations. |
| Medium | Homepage metadata lacked social images and structured data. The catalogue editor had no indexing directive. | Added social cards and JSON-LD and marked the editor noindex. Kept crawling available so Google can read its directive. |
| Medium | Product cards loaded original PNG artwork. The homepage used a single hero image. | Added WebP variants from the existing artwork, lazy loading for catalogue images and a responsive hero source. The ten card variants total 382 kB compared with 8.84 MB for their original files. The hero's mobile variant is 67 kB compared with 131 kB for its original. These are file sizes. |
| Low | Missing pages already returned a real 404 with the hosting default content. | Added a branded 404 with useful navigation and confirmed that missing paths still return 404. |
| Owner | Search Console showed no visible property in the signed-in account. No Google verification marker or Analytics ID was present in the original storefront. | Prepared Domain property and sitemap steps and an optional analytics configuration. |

The canonical origin is `https://hidayetipirinc.com`. HTTP and the www hostname redirected to it. The separate spelling `hidayetiprinc.com` timed out during the audit and its ownership was unverified. The project configures only the verified domain.

## Code and content

- `index.html`, `en/index.html`, `app.js`: locale-specific initial HTML and metadata, crawlable catalogue links, wholesale destination, and responsive images. Product links supplement the existing dialog and WhatsApp actions.
- `scripts/build-seo.mjs`: dependency-free Node generator for homepage metadata and catalogue links, product pages, wholesale page, image variant map, and sitemap. It validates slugs and source image existence. Run `node scripts/build-seo.mjs` after saving product edits from the editor. Commit the catalogue and generated files together. The sitemap omits `lastmod` because the catalogue does not record meaningful update dates.
- `urunler/*/index.html`, `toptan-pirinc/index.html`, `seo-pages.css`: standalone inquiry pages using the catalogue's existing product facts and artwork. Product pages use Product and BreadcrumbList JSON-LD. The homepages use WebSite and Organization. Current price, inventory and delivery are confirmed through WhatsApp, so there is no Offer markup.
- `robots.txt`, `sitemap.xml`, `_redirects`, `404.html`, `editor.html`: crawl controls, canonical redirects, 404, and editor noindex.
- `assets/seo/`, `data/seo-images.js`: optimized image variants and their source mapping. Original images remain available. Use a new filename when replacing artwork or regenerate both derivative files and rerun the generator.
- `analytics.js`, `data/analytics-config.js`: optional GA4 integration. The deployed ID is empty. Loading requires explicit opt-in. The integration queues one pageview, product views and selections, and contact-link clicks. No purchase or confirmed-lead event is inferred. The owner should disable GA4 Enhanced measurement when configuring this integration so the explicit events govern outbound clicks.
- For an optional URL-prefix verification path, set `GOOGLE_SITE_VERIFICATION` to the real HTML-tag token when running `node scripts/build-seo.mjs`, then commit the generated homepage. Domain verification via DNS is the primary owner action. Keep the variable available for future regeneration if choosing the HTML-tag method.

## Verification

- Local HTTP and Netlify production checks passed on all eight sitemap URLs. Each has one H1, a unique title and description, a self-canonical, valid JSON-LD syntax, and working internal references. Turkish characters survived UTF-8 rendering.
- Confirmed live 301 responses for `/index.html`, `/en/index.html`, and tested slashless directory variants. Verified a real branded 404, the editor's noindex, robots, sitemap, and representative WebP and social images.
- Browser checks covered 390 px and 1440 px product rendering, catalogue weight filtering, the existing product dialog, WhatsApp draft contents, mobile keyboard menu, language navigation, and the wholesale link. No WhatsApp message or purchase was sent.
- Node syntax checks passed. A mocked analytics check covered empty configuration, refusal, opt-in, one pageview, sanitized referrer, a WhatsApp click, and withdrawal. Live GA4 events require an owner Measurement ID and approval of the consent notice.
- PageSpeed Insights returned a quota error for the mobile run, so there is no Lighthouse score or measured change in field Core Web Vitals. The image-size comparison above is not a performance score.

## Google account and business eligibility

Search Console ownership, submission, and actual Google indexing remain unverified. An indexable 200 response and a valid sitemap establish technical readiness. Google must still crawl and select the pages. [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

The current inquiry catalogue lacks published fixed prices, verified availability, direct checkout, payment, and public shipping or returns terms. It does not qualify for Merchant Center online free listings in its current form. Product JSON-LD describes the products, without offer or review fields that would qualify them for Product rich results. [Merchant Center website requirements](https://support.google.com/merchants/answer/12160471) · [Free listings documentation](https://support.google.com/merchants/answer/13889434)

In-person customer contact during stated hours could not be established. Business Profile eligibility is therefore unverified. Revisit it only if the owner confirms qualifying customer contact, the real address or service area, category, hours and contact details. [Google Business Profile eligibility](https://support.google.com/business/answer/13763036)
