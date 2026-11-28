# SEO monitoring

| Signal | Where to measure | What to record |
|---|---|---|
| Indexed pages | Search Console → Indexing → Pages and URL Inspection | The status of each sitemap URL and the Google-selected canonical for flagged pages. |
| Impressions, clicks, queries and CTR | Search Console → Performance → Search results | Compare 28-day periods, filtered to Türkiye. Break out brand, wholesale and pack queries. CTR is clicks divided by impressions. |
| Organic visitors | GA4 → Reports → Acquisition → Traffic acquisition | Organic Search sessions and landing pages once consented measurement is active. Search Console clicks and GA4 sessions use different definitions. |
| WhatsApp and other contact clicks | GA4 → Events | `whatsapp_click` by `inquiry_type` and `item_id` where present. `contact_click` records only phone or email method. |
| Product activity | GA4 → Events | `select_item` on catalogue product links and `view_item` on detail pages. |
| Confirmed inquiries, qualified leads and sales | The business’s private order or inquiry records | Count actual inbound messages, qualified quote requests, and confirmed orders separately. Use aggregate counts by week and product. Avoid personal information in GA4. |
| Core Web Vitals | Search Console → Experience → Core Web Vitals or PageSpeed Insights | Use field data when it becomes available. Monitor the 75th percentile against LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1. |

Record a baseline after verification, then review monthly. Review the 5 kg, 10 kg and 40 kg product destinations alongside wholesale inquiries. Compare completed sales only with the business records. A click can open an inquiry draft, while a customer must send it separately.
