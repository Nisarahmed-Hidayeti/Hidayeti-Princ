# Editable marketing economics and lead reconciliation

Open MARKETING_ECONOMICS.html locally in a browser. All business inputs start blank; nothing is sent or stored. It calculates only after necessary inputs exist. Currency must be consistent (use TRY if all inputs TRY). Use net revenue and cost on a consistent tax basis. Three optional rows compare actual/owner-entered CPC scenarios using the same operating inputs. No CPC, margin, conversion or forecast was fabricated.

Inputs: average first-order value, product cost, delivery/fulfillment, other variable costs, expected additional repeat orders per acquired customer, qualified-lead rate, qualified-lead-to-order rate, click-to-inquiry rate, ad budget and CPC. Enter explicit 0 only when known zero; blank means unknown. Repeats are assumptions for a defined owner-selected cohort horizon; no horizon or repeat value is assumed. Same contribution per repeat is an explicit simplification, so first-order break-even CAC is shown separately. Costs exclude fixed overhead unless owner allocates it; break-even is not a sensible target profit.

Formulas:
- Contribution/order = value − product cost − fulfillment − other variable costs.
- First-order break-even CAC = contribution/order.
- Repeat-adjusted break-even CAC = contribution × (1 + expected additional orders). Use cautiously; no repeat guarantee or discounting modeled.
- Break-even qualified CPL = adjusted CAC × qualified-lead-to-order rate.
- Break-even all-inquiry CPL = qualified CPL × qualified-lead rate.
- Break-even CPC = inquiry CPL × click-to-inquiry rate.
- Scenario clicks = budget/CPC; inquiries = clicks × click-to-inquiry; qualified = inquiries × qualified-lead rate; new customers = qualified × qualified-lead-to-order.
- Contribution after ad spend = new customers × adjusted CAC − budget. Forecast fractional values are expectations, not actual people/orders.

To retain a profit cushion, set your actual target CAC/CPL BELOW break-even using your own overhead/profit policy. Negative contribution displays as loss economics, not a recommendation to bid negative amounts. Test sensitivity by changing one input at a time (CPC, qualified rate, close rate, fulfillment, repeat assumption); compare three CPC scenarios only when real/planning inputs exist. No campaign should launch from an empty model.

## Weekly private reporting

WEEKLY_LEAD_REPORT.csv is blank. One row per week/source/product/cohort. Definitions: inquiry = an actual incoming conversation; qualified = real need/quantity plus serviceable delivery and reachable buyer; quote = actual offer delivered; confirmed order = operationally accepted order under agreed terms; repeat = returning customer's subsequent order. Clicks are diagnostic and can exceed/fall below conversation counts because of repeat taps, consent denial, cross-device and source uncertainty. Do not divide weekly orders by this week's leads as a close rate when orders came from older cohorts.

Use non-identifying internal inquiry IDs for private reconciliation; an authorized operator may map to operational records in restricted storage, never public Git or GA4. Record asked source, initial inquiry week and order week. Revenue/cost/profit must come from actual records; contribution = revenue − product − fulfillment − other variable costs, and after-marketing = contribution − allocated marketing spend. Avoid double-counting repeats as new acquisitions. Report unknown source as unknown. Keep aggregate template private once filled.

Existing GA4 events: page_view; view_item; select_item; whatsapp_click; wholesale_inquiry_click; contact_click. Wholesale is a subset of WhatsApp, not an additional lead to add to it. Empty measurement ID keeps GA4 off. Regression tests cover missing ID, denied/granted consent and sanitized event payloads. With the real ID, use [Analytics](https://analytics.google.com/) Admin → Data streams → Web → measurement ID; review privacy/controller/transfers, then test Realtime/DebugView after consent before interpreting live data. No customer names, message text, phone numbers or addresses belong in event parameters or page URLs.
