# Conversion funnel and operating definitions

```mermaid
flowchart LR
  A[Search / social / referral] --> B[Website session]
  B --> C[Relevant product / wholesale view]
  C --> D[Contact click]
  D --> E[Actual incoming inquiry]
  E --> F[Qualified inquiry]
  F --> G[Quote delivered]
  G --> H[Confirmed order]
  H --> I[Repeat customer]
```

| Stage | Source | Current measurement / rule |
|---|---|---|
| Google visibility | Search Console Web and country/date filters | 26 impressions / 6 Turkish clicks in available baseline; no query/page attribution |
| Session | Real GA4 acquisition report | Unknown until actual ID and consent-approved collection; never replace with GSC clicks |
| Relevant page view | page_view path and view_item | Existing eight canonical routes; standalone product and modal view supported; do not count select_item as another unique person |
| Product selection | select_item | Catalogue/card/comparison product link or detail-button intent |
| WhatsApp click | whatsapp_click | Opens draft only; not received message |
| Wholesale click | wholesale_inquiry_click | Subset of WhatsApp clicks; never add to received leads |
| Phone/email click | contact_click | Opens dialer/email app only; neither call completion nor email receipt proven |
| Received inquiry | Private operational record | Actual inbound message/call/email, deduplicated; exclude tests, spam and repeat taps |
| Qualified inquiry | Operator decision | Real product/quantity need, reachable buyer and actual serviceable delivery area |
| Quote delivered | Private operational record | Actual offer sent; retain actual terms/version privately |
| Confirmed order | Operational acceptance | Agreed product/quantity/total price/payment/delivery and actual acceptance; no synthetic purchase event |
| Repeat customer | Matched customer cohort | Acquired customer who actually bought again in stated observation horizon |

GA4 currently off with empty ID. Its existing opt-in/withdrawal behavior and sanitized events remain intact; no duplicate tracker installed. Real receipt and orders cannot be inferred from analytics. Names, phone/email, messages, addresses and full WhatsApp query strings must not become analytics event parameters.

First measurement priorities: actual ID and live ingestion check; owner device/inbox test; daily private incoming inquiry count/source; qualified/quote/order follow-through using matched initial-inquiry cohorts. Contacts can happen offsite or without consent, so analytics is incomplete. Use unknown source where appropriate. Never present a click-to-message ratio as a precisely measured causal rate across unmatched systems.

Owner controlled receiving test: from a second device/account, choose a real product, inspect prepared number/name, send an explicitly labeled owner test only if owner chooses, check business chat receipt independently from notification, then inspect mute/app/OS permissions and device connectivity. Repeat a chosen email test and check junk/spam. Exclude tests from customer reporting. No messages/calls/emails were sent by the agent.

The earlier detailed contact and analytics test reports remain the source of the existing implementation contract; see linked references in IMPLEMENTATION_REPORT.md.
