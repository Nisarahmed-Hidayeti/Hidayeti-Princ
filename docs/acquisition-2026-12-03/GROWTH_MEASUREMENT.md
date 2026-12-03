# Growth measurement and economics

Open CUSTOMER_ECONOMICS.html locally. It is a private standalone tool with no network requests, analytics, external scripts or storage. Retail/wholesale prices, pack quantity, acquisition cost, packaging, delivery, payment and other variable costs are separate blank inputs. Actual matched cohort inputs include advertising spend, inquiries, qualified inquiries, quotes, inquiries won, orders, new customers, repeat customers and first-order revenue. No price/cost/count was invented. The earlier economics model remains valid for its simpler assumptions; this tool adds requested cost detail and actual first-order cohort metrics.

## Formula definitions

Use the same currency/tax basis and product/order configuration. Let P be selected retail/wholesale price per pack, N packs/order, C acquisition cost/pack; K packaging, D delivery, F payment and O other variable cost/order.

- Order revenue = P×N; variable cost = C×N+K+D+F+O.
- Contribution/order = revenue − variable cost. First-order break-even CAC equals this contribution; profitable target must be lower to cover overhead, risk and desired profit.
- Inquiry close rate = inquiries resulting in at least one order / received inquiries. An inquiry with multiple orders counts once in numerator. Qualified close rate uses qualified inquiries from the same cohort.
- Break-even received CPL = contribution × inquiry close rate; break-even qualified CPL = contribution × qualified close rate. These are first-order decision limits, not bid recommendations.
- Actual qualified CPL = matched advertising spend / qualified inquiries.
- Actual CAC = matched spend / genuine new ordering customers. No new customers means undefined, not zero.
- Actual first-order revenue/acquired customer = that cohort's first-order revenue / new customers.
- Repeat-customer rate = those acquired customers who actually bought again / acquired customers, with stated observation horizon. No repeat revenue or lifetime value forecast is generated.
- Modeled first-order contribution after ads = contribution/order × new customers − ad spend. This assumes the same first-order configuration; heterogeneous orders require actual cost reconciliation. Actual all-order contribution after ads must come from operational order records, not this simplifying model.

All ratios require a positive known denominator; missing values show —. Negative contribution raises a warning. Inconsistent matched cohort counts are flagged. A blank optional wholesale price does not block a known retail calculation, and switching channel never invents the missing price. Test inputs used for verification were synthetic and cleared; the delivered tool starts blank.

## Weekly report — duplicate blank row, keep filled copy private

| Week / source / cohort | Sessions | Relevant product/wholesale views | WhatsApp clicks | Wholesale subset | Phone/email clicks | Actual incoming | Qualified | Quotes | Accepted orders | New customers | Repeat customers | Ad cost | Actual contribution after variable costs and ads | Evidence/limits |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | | | | | | |

Sessions and relevant landing views come from the real GA4 property only after activation; consent/ad-blocking undercount is disclosed. Google clicks are separate acquisition evidence, not sessions. De-duplicate actual received inquiries across channels. Wholesale is a subset of WhatsApp, never additional leads. Exclude owner tests/spam; retain unknown source when necessary. Match inquiry cohorts to later orders rather than dividing unrelated current-week numbers. Store identifying customer details only in restricted operational records, not Git or GA4.

Before measurement activation, follow the existing ANALYTICS_STATUS.md: real ID from Analytics → Admin → Web stream, approved controller/privacy/transfer disclosures, consent-denied/granted and withdrawal checks, then actual property ingestion. No new ID or duplicate tracker added. Local regressions exercise page/product/select/WhatsApp/wholesale/phone/email events and sanitization but cannot prove ingestion into an unconfigured property.

Weekly decision: sessions missing → measurement; low relevant sessions → acquisition; visits/no clicks → relevance/trust/CTA; clicks/no received inquiries → draft/receipt checks; unqualified leads → geography/audience; quotes/no orders → actual terms/price/response objections; profitable accepted orders → cautious capacity-aware expansion. Small samples do not prove uplift.
