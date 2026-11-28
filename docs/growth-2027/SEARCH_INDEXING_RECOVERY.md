# Search indexing recovery

Fresh authenticated URL Inspection and live tests completed 28 November 2026, 23:51–23:54 Europe/Istanbul, against the pre-release production site. Every canonical is available to Google in its live test. This does not establish indexing. No indexing requests or account settings changed.

| Canonical URL path | Fresh Google index status | Google-selected canonical | Last indexed crawl | Live test |
|---|---|---|---|---|
| / | On Google | Inspected URL: https://hidayetipirinc.com/ | 16 Nov 2026 04:01:10 | Available; 23:54 |
| /en/ | Unknown to Google | None provided | None | Available; 23:53 |
| /toptan-pirinc/ | Discovered, not indexed | None provided | None | Available; 23:51 |
| /urunler/hidayeti-basmati-5-kg/ | Unknown to Google | None provided | None | Available; product enhancement warning; 23:51 |
| /urunler/hidayeti-basmati-10-kg/ | Unknown to Google | None provided | None | Available; product enhancement warning; 23:52 |
| /urunler/buhari-basmati-5-kg/ | Discovered, not indexed | None provided | None | Available; product enhancement warning; 23:52 |
| /urunler/buhari-basmati-10-kg/ | Discovered, not indexed | None provided | None | Available; product enhancement warning; 23:52 |
| /urunler/buhari-basmati-40-kg/ | Discovered, not indexed | None provided | None | Available; product enhancement warning; 23:52 |

Live product tests identify invalid Product snippets. Expanded Hidayeti 5 kg detail confirms missing offers/review/aggregateRating. Current descriptive Product data is valid schema vocabulary but not Google rich-result eligible. Do not invent any of those fields. A real owner-authorized public offer can be considered later; absence is not a demonstrated crawl/indexing block. All five product live tests showed page availability and valid breadcrumb detection. The live test fetch timestamp is not the indexed version's last crawl.

Sitemaps dashboard: sitemap.xml successful, submitted 13 November, last read 25 November, eight discovered pages. Homepage's indexed detail separately says temporary sitemap processing error; retain that discrepancy, but do not delete/re-submit a successful sitemap as a supposed fix. Referring pages sometimes show the other spelling hidayetiprinc.com; this is a discovery clue, not Google's selected canonical. No redirect ownership/control over that domain was assumed.

All eight are in sitemap.xml, have self-declared canonicals, index/follow metadata and crawlable incoming links; robots permits them. Actual HTTP and link results are recorded in GROWTH_IMPLEMENTATION_REPORT.md. A declared canonical is not evidence of Google's selection. Aggregate Pages report dated 23 November listed seven discovered URLs and three expected redirects; it can differ from newer individual inspection reports.

Distinctiveness: homepage Turkish/English are language alternatives with hreflang. Product pages differ by actual family, pack weight, original package images, exact pack arithmetic and selected-product inquiries. This release adds the owner-confirmed family appearance distinction, without padding pages or inventing cooking properties. Same-family variants honestly share facts. Wholesale page serves a different quote intent and links every pack. Do not create city pages or duplicate keyword pages to try to force indexing.

## Exact recovery workflow

Open [Search Console](https://search.google.com/search-console?resource_id=sc-domain%3Ahidayetipirinc.com). Select hidayetipirinc.com if necessary. Paste each full https://hidayetipirinc.com URL above in URL Inspection, starting with wholesale, Buharı 40 kg and both Hidayeti packs.

1. Expand Page indexing. Record status, user-declared canonical, Google-selected canonical and last crawl verbatim in INDEXING_TRACKER.csv. Use “not provided” when the report omits a field.
2. Run Test live URL. Record result/date separately from indexed status. Review rendered screenshot/HTML and loaded resources; confirm page's actual content and canonical. A successful live test does not establish selection, duplication status or indexing.
3. If available to Google with the intended content, use Request indexing once for the changed priority page. Do not repeatedly submit unchanged URLs. No request was submitted as part of this release.
4. In Sitemaps submit https://hidayetipirinc.com/sitemap.xml if absent or errored. If already successful, leave it and monitor discovery. Do not delete/recreate it merely to get attention.
5. Review individual reports after processing and compare at 7/14/28 days. Capture reasons and evidence rather than promising an indexing deadline. Investigate a reproducible HTTP, robots, rendering or wrong-canonical issue only if one appears.

[Google URL Inspection documentation](https://support.google.com/webmasters/answer/9012289/) and [recrawl guidance](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl) distinguish live availability from indexing; requests and sitemaps give no inclusion guarantee.
