# Analytics status — 3 December 2026

**Live GA4 collection is off.** `data/analytics-config.js` still sets HIDAYETI_GA4_ID to an empty string. No measurement ID was guessed and no analytics account configuration changed. There is no historical visit or click reconstruction available from this code. Search Console's six Turkish Google clicks are an acquisition indicator, not GA4 sessions or confirmed leads.

## Tested event contract

| Stage | Event / record | Meaning |
|---|---|---|
| Visit/page | page_view | One pageview after consent on a loaded page; not a unique buyer |
| Product detail | view_item | Standalone detail page or product-dialog opening; dialog support added |
| Product interaction | select_item | Catalogue link / detail button selection |
| WhatsApp handoff | whatsapp_click | Contact-link activation; not a sent message |
| Wholesale handoff | wholesale_inquiry_click | Subset of WhatsApp clicks, do not add to total leads |
| Phone/email | contact_click with method tel/mailto | Intent to open dialer/mail app; not completed communication |
| Actual incoming | Private operational record | Received conversation/call/email, deduplicated |
| Qualified | Private operational record | Actual product need/quantity plus serviceable area and reachable buyer |
| Quote | Private operational record | Offer actually delivered to buyer |
| Confirmed order | Private operational record | Order accepted under agreed actual terms; no purchase event faked |

Analytics tag is not inserted before opt-in; declined/unknown consent leaves it unloaded. Ads storage/user-data/personalization remain denied. Withdrawal disables collection. Local tests verify a single initial pageview, relevant product events, contact events, URL query/hash omission and referrer reduction to origin. Event payloads use product IDs, page paths, inquiry type and method, not full WhatsApp URLs or message text. Customer name/phone/email/address/messages are not sent as event parameters. Analytics still involves third-party processing; code tests are not a legal compliance certification.

Tests ran in an isolated Node mock using G-LOCALTEST, not a real property or network send. This validates event construction and consent branches. Actual ingestion into the real GA4 property cannot be confirmed until the owner supplies the genuine ID. No local test events are claimed as visitors or real leads.

## Exact activation and verification

1. Owner opens [Analytics](https://analytics.google.com/) and selects the property for hidayetipirinc.com. Admin → Data collection and modification → Data streams → Web → correct site stream. Copy the **G- measurement ID** (not property number, GTM ID or secret). If no correct stream exists, create one only with owner account/terms decisions.
2. Provide the ID plus approved controller/privacy/cookie/transfer disclosures. Configure the source and redeploy; do not paste an invented token or send an account secret. Keep ad signals disabled.
3. Use an owner test browser with consent declined: no analytics tag should load and no analytics events should be sent. Opt in, then check Realtime/DebugView or Tag Assistant as appropriate; inspect one pageview, standalone and dialog product views, selection, WhatsApp/wholesale and telephone/email clicks. Do not send messages/calls to test the site event. Separate test traffic from customers; a test click is never a lead.
4. Review Web stream Enhanced Measurement: avoid automatically collecting full outbound link URLs or unexpected form fields. Ensure the configured stream does not introduce personal-data collection beyond this deliberately sanitized event contract. Do not mark generic clicks as purchases or orders.
5. Verify decline/withdrawal again and re-check actual event payloads; update privacy documentation for actual processing. Only then use Reports → Acquisition and event reports with matching country/date/source filters. Cookie refusal, ad blockers and repeat clicks mean analytics is an incomplete diagnostic sample.

[Google tag troubleshooting](https://support.google.com/analytics/answer/9311124?hl=en). Use SALES_WEEKLY_TRACKER.md for separate actual received/qualified/quote/order counts. Do not subtract current orders from current week's leads if they belong to earlier cohorts.
