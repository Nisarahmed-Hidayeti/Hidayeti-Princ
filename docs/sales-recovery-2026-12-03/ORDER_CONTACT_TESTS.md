# Order and contact tests — 3 December 2026

## Destinations and scope

WhatsApp: https://wa.me/905344641463; telephone: tel:+905344641463; primary email hidayetiprinc@hotmail.com; existing secondary faryab94@gmail.com. These match the owner-approved existing catalogue configuration. No business contact changed. “Working” below means link construction, rendered accessibility and handoff; it does not mean a conversation was received.

Static contact inventory covers all eight canonicals: Turkish/English homepage, wholesale, and all five product pages. Baseline 36 links (26 WhatsApp, 3 telephone, 7 email); revised static HTML 64 (32 WhatsApp, 17 telephone, 15 email). Homepage JavaScript adds the five catalogue-card inquiry links per language; product dialog links are created on demand. Raw static inventory is CONTACT_LINK_INVENTORY.json.

| Check | Result | Limit |
|---|---|---|
| Every static WhatsApp target | Correct international digits and encoded draft where applicable | Generic contact-number link intentionally needs no prefill |
| Telephone and both emails | All parsed destinations correct | No real call, sent email or mailbox receipt tested |
| Five rendered cards | Correct family/weight/name in each selected-product prefill | Message draft must be edited/sent by visitor |
| Product dialogs | Keyboard Enter opens details, focus moves to close; close returns focus to trigger; matching WhatsApp, phone and email alternatives | No message sent |
| Selected-product inquiry | Name/weight plus editable quantity and delivery-province placeholders | No claimed stock, price or delivery coverage |
| Wholesale inquiry | Product, quantity, province, optional single/recurring intent retained | No MOQ or repeat discount invented |
| External desktop handoff | Official WhatsApp landing shows correct +90 534 464 14 63 and Buharı 40 kg message | Stopped before login/app/send |
| External mobile-width handoff | Official WhatsApp landing shows correct recipient and full wholesale draft | 390 px browser viewport, not a real phone/OS app delivery test |
| Mobile quick actions | All five products and wholesale: two unobstructed, visible 48 px high targets | Device safe-area CSS included; physical handset testing remains owner step |
| Mobile/desktop layouts | Eight pages checked at 390×844 and 1440×900; no horizontal overflow | Not an audit of every browser/device |
| Images | No completed image load failures in desktop checks; deferred lazy images completed on subsequent observation | Initial offscreen deferred loads were not counted as broken resources |
| Order language | Added explicit draft/send and no-order-confirmation explanation | Cannot verify an order that does not exist |

## Automated checks

Dependency-free builder and app/analytics syntax pass. Eight canonical page checks pass HTTP/metadata, sitemap/robots, internal links, JSON-LD and real 404 behavior in local preview. All 64 static contact links pass destination and relevant prefill assertions. Analytics sandbox tests pass missing ID, decline, opt-in, one pageview, standalone product view, catalogue selection, modal product view, WhatsApp/wholesale clicks, phone/email events, query/referrer sanitization and withdrawal. Test ID G-LOCALTEST was only used in an isolated mock; never deployed or sent to Google.

Main styles.css (including 90% hero), motion.js, original product catalogue/facts and empty analytics config are byte-identical to baseline. Small contact layouts are in seo-pages.css. No packages, backend, ad service or paid subscription added.

## Owner-only delivery confirmation

Using a second real device/account, open a real product page, then independently send an explicitly labeled owner test message if you choose. Confirm receipt in the business WhatsApp chat, then check notification settings/unmuted conversation/OS permission and relevant device connection. Repeat an owner-chosen email test and check spam/junk/other folders. These tests are **not performed by this agent** and must not be counted as customer leads. Do not infer that an official handoff page proves the number is registered or notifications work.

The site cannot generate a new-order email simply from a WhatsApp link click. A future form's notification must be tested separately end to end.
