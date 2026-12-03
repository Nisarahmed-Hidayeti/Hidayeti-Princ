# Conversion improvements

## Implemented, without redesign

1. Product facts and inquiry panel come before package images in document order and on mobile. Desktop keeps the established image-left / details-right layout. This improves reading and keyboard order without hiding photos.
2. Persistent mobile contact bar on five product pages and wholesale: selected-pack price inquiry or wholesale quote plus direct telephone alternative. Targets are 48 px tall, account for device safe area, and reserve bottom page space so final content remains reachable.
3. Phone and product-subject email links beside the primary product inquiry and in product dialogs. Wholesale has the same alternatives near its main CTA. The existing secondary email remains public on both homepages.
4. All selected-product drafts now include quantity and delivery-province prompts. Wholesale keeps its optional recurring-order prompt. These are public draft placeholders; no input form or customer-data storage was introduced.
5. Turkish and English catalogue help explains the exact send step and offers phone/email. Small accessible FAQs answer delivery coverage and order-confirmation questions without promising service, response hours or pricing.
6. Product pages clarify that price, stock, payment and delivery need confirmation; opening WhatsApp is not an order. Product type, all original weights and owner-confirmed appearance distinction remain as recorded. No wholegrain/origin/health claim added.
7. Optional GA4 now records view_item when a product dialog opens, in addition to existing select_item. Actual ID remains blank and the integration remains off.

Preserved: five products, all contacts, approved artwork, 90% opening height, navigation, theme and smooth animation code. No reviews, offers, prices, discounts, certifications, inventory or delivery promises invented.

## Lightweight form recommendation — not enabled

A form can capture visitors who prefer email or cannot use WhatsApp. It does not create traffic or fix insufficient demand. Proposed simplest receiver is **Netlify Forms on the existing Netlify site**, not a new bespoke server. Netlify would store submissions and can forward notifications; this is an external data-processing change and may affect plan usage/fees, so owner approval/setup is required first.

Exact proposed fields: real product-ID select; quantity/unit; delivery province; reply email; optional business name; optional short purchasing question. No street address, payment details, identity documents, file uploads, account creation, or marketing subscription. Make accessible labels and limits explicit; validate selected product, reasonable length and email shape, not whether every email belongs to a real buyer. Avoid requesting both phone and email by default.

### Required setup before implementation

- Owner identifies correct Netlify project by custom domain hidayetipirinc.com at [Netlify projects](https://app.netlify.com/). Confirm current plan/submission limits and any costs; do not enable a paid plan automatically.
- Approve processing/storage, controller identity, purposes/lawful basis, recipients/transfers, retention/deletion responsibility and inquiry privacy notice. Keep a public private-home address out of the site; resolve required legal seller disclosures privately. A notice acknowledgment is not blanket marketing consent.
- Enable form detection for that site; implementation would supply a static HTML form with method POST, a form-name, Netlify detection attribute, empty hidden honeypot field and strict field/length limits. Built-in spam filtering + honeypot are the initial protection. Consider reCAPTCHA only after actual abuse and privacy/accessibility review; no secret keys in public JS.
- Configure Forms → Submission notifications → Add notification → Email, selecting **hidayetiprinc@hotmail.com** only after owner confirms this is the operational receiving inbox. Notification setup is not assumed automatic. Keep existing phone/WhatsApp alternatives.
- Assign a real operator to review Forms → Verified submissions and Spam as a fallback to email. Decide retention and deletion cadence, least-privilege access and any no-PII operational tracking.
- Before going live, run an explicitly labeled owner-authorized test: valid submission visible in Verified submissions AND email received with correct subject/body; reply reaches test sender; honeypot rejection; invalid/oversized values rejected; failed/offline submit shows a truthful recoverable error and preserves user-entered fields in memory; successful state says “request received”, never “order placed.” Do not count test submissions as customer inquiries.
- If verified submission exists but email does not arrive, investigate notification configuration/spam rather than claiming the submission disappeared. If neither exists, investigate detection, POST endpoint/network, validation and spam classification.

No form markup, receiver, customer record, notification subscription or billing was added in this release. Site remains an inquiry catalogue.

Official sources checked 3 December: [Netlify setup](https://docs.netlify.com/manage/forms/setup/), [spam protection](https://docs.netlify.com/manage/forms/spam-filters/), [notifications](https://docs.netlify.com/manage/forms/notifications/), [troubleshooting](https://docs.netlify.com/manage/forms/troubleshooting-tips/), [KVKK disclosure guidance](https://www.kvkk.gov.tr/Icerik/4132/aydinlatma-yukumlulugunun-yerine-getirilmesinde-uyulacak-usul-ve-esaslar-hakkinda-teblig).
