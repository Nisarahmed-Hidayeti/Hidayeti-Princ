# Separate retail checkout proposal — not implemented

Purpose: let a retail buyer see an actual total and order directly, potentially supporting conventional Merchant Center onboarding. This is a business/operations decision, not an automatic growth fix. Preserve wholesale inquiry independently.

Option A: add an approved hosted retail store while retaining marketing/catalogue routes, with carefully planned redirects/canonical ownership and shared approved product facts. Requires actual platform/domain/fulfillment/privacy decisions and an approved migration plan. Option B: keep static architecture and add an approved secure checkout provider plus a server-side order/webhook receiver. This preserves the front-end but introduces an order system, inventory/pricing truth, signature validation, idempotency, secrets and operational responsibility. A bare payment link is not a complete direct retail ordering system.

| Cost line | Verified amount / evidence needed |
|---|---|
| Store/checkout platform subscription and hosting | Blank; actual provider/account quote |
| Payment onboarding, per-transaction and refund fees | Blank; owner-approved PSP/acquirer contract |
| Implementation, maintenance, monitoring and support | Blank; scoped quote after chosen architecture |
| Packaging, delivery, failed-delivery and return costs | Blank; actual business costs |
| Legal/privacy/accounting and label review | Blank; actual professional scope/quote |

No claim that any platform is free or cheapest. Actual retail contribution must include these variable costs and allocated overhead before acquisition spend.

Operational requirements: legal seller and required notification disclosures, actual fixed prices/tax/unit basis, authoritative stock, shipping geography/fees/timing, cancellation/refund and complaint process, invoices, support operator and paid-order fulfillment. Technical requirements: HTTPS checkout, payment credentials on server only, verified provider webhook before “paid” status, durable idempotent order IDs, retries, reconciliation/refunds, notifications with dashboard fallback and retention/access controls. Never mark paid or confirmed solely from browser redirect. No customer/payment details in GA4.

Merchant Center is a separate review, not guaranteed by adding checkout: product price/availability and landing/feed must match, website ownership/business/purchase policies must be verified and requirements met. Current WhatsApp-only site lacks the required direct purchase flow. Owner should approve a scoped cost/operations plan only after real visitor/inquiry evidence and fulfillment economics justify it. No payment integration/account/billing/merchant feed created.

Source: [Google online store requirements](https://support.google.com/merchants/answer/12160471?hl=en).
