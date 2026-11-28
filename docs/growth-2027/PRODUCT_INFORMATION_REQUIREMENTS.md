# Verified product information

The five registered products and weights are unchanged: Hidayeti 5/10 kg; Buharı 5/10/40 kg. All remain Basmati. Owner confirms current website pictures and darker appearance of Hidayeti/Sıla; Buharı's appearance is closer to rice commonly used in Türkiye. “Esmer” here is colour only. Do not infer wholegrain, national origin, cultivar, cooking yield, health benefits or superiority. Preserve existing package names rather than renaming listings Sıla.

## Reusable model

`data/products.js` owns product IDs, slugs, family, approved names, pack weight and front/back image references. `data/product-information.json` owns verifiedOn/source, current-photo approval, bilingual family appearance and optional product-ID keyed facts. The builder generates the browser information file; homepage cards, dialogs, static catalogue and detail pages consume these facts. Text is escaped. Unknown product facts remain absent.

| Information | Current treatment | Evidence needed before publication |
|---|---|---|
| Photos | Current files owner-confirmed | Reconfirm any replacement; readable actual label images if details are transcribed |
| Brand/type/weight | Existing five listings retained | Owner-approved label for any catalogue change |
| Appearance | Owner-confirmed bilingual description | New owner confirmation to change |
| manufacturer | Optional verified string rendered in specifications | Exact legal operator/distributor name from label/document |
| origin | Optional verified string | Exact label origin and product association |
| ingredients / storage | Optional verified strings | Legible label and approved transcription |
| useCases | Optional verified string | Supported instructions; no invented trials or serving yields |
| delivery / minimumOrder | Optional verified strings | Explicit product-specific coverage/minimum/conditions and update owner |
| Public price | Not published; quote path retained | Owner-authorized amount, currency, unit/tax basis and validity; add tested offer model only then |
| Availability | Not claimed | Actual inventory/refresh responsibility and confirmation timestamp |
| Order process | Existing WhatsApp inquiry and confirmation | Final order/payment, cancellation and fulfillment terms require review |

Example optional entry, only after verification: products[existingId].storage = exact approved label wording. Supported fields reject unknown/empty/non-string entries during build. Do not put proposed claims into the public model. Perishable price/stock needs a defined refresh workflow, not a permanent hardcoded “in stock.”

Owner data request: supply product-ID keyed label transcriptions, legal operator/origin/storage/instructions, serviceable provinces, minimums and quote/payment terms privately. No need to provide an exact private home address in chat. Current photos are already approved; do not repeat that request.
