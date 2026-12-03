# Quote and notification options — decision-ready, inactive

Existing WhatsApp/telephone/email flows work at link/handoff level. Notification receipt is still owner-test-only. No form, personal-data receiver or paid integration has been activated. The detailed existing CONVERSION_IMPROVEMENTS.md contains the proposed minimal field list and owner-controlled delivery test; it remains the implementation baseline.

## Current Netlify findings

[Netlify Forms setup](https://docs.netlify.com/manage/forms/setup/) documents static form detection and hosted handling; [spam controls](https://docs.netlify.com/manage/forms/spam-filters/) include built-in filtering/honeypot and optional reCAPTCHA; [notifications](https://docs.netlify.com/manage/forms/notifications/) need explicit configuration. Submissions are stored and exposed in the site's Forms dashboard, not merely forwarded by the browser.

Pricing is **not assumed free for this site**. On 3 December, the [Forms usage documentation](https://docs.netlify.com/manage/forms/usage-and-billing/) says credit-based plans have free/unlimited Forms while legacy plans are metered and may auto-upgrade by usage; the general [pricing page](https://www.netlify.com/pricing/) also describes included usage credits including form submissions. The project's actual plan, billing behavior and enabled form detection have not been privately confirmed. Owner must inspect Team → Usage & billing and project Forms → Usage before approving any activation; documentation alone is not this account's cost quote.

## Proposed implementation contract

Optional small quote form: real product select, quantity/unit, province, preferred contact method, exactly one required contact detail for that method, optional business name. No street address, attachments, payment/identity data, hidden marketing opt-in or account signup. Frontend labels, inline error summary, keyboard focus, sensible lengths and product/quantity checks. Owner/adviser approves actual controller, purpose/legal basis, recipients/transfers, retention/deletion and notice; do not bundle marketing permission into a quote.

Netlify detection must be enabled and a static POST form provided only after approval. Apply honeypot/filtering and limits; review actual abuse before adding another challenge/provider. Client validation is convenience, not security. Any stronger server validation, rate limits or durable idempotency requirement must be implemented at an approved receiving endpoint; do not claim native Netlify provides custom order-level guarantees.

Prevent accidental duplicates by disabling submit while pending, preserving a request token for a retry and reconciling repeat notifications in the operator queue. A frontend button lock alone cannot guarantee deduplication across tabs/retries. If durable idempotent acceptance is mandatory, an approved small server receiver with validated fields, rate limits, idempotency storage and explicit accepted request ID is required. That would be an additional data/backend integration and cost decision, not silently added here.

Never show “inquiry received” or “order placed” from a click, timeout, offline state or unverified response. A platform response and spam filtering can differ from a verified operator queue. Final wording must match what the receiver can prove. Require an acceptance receipt from the approved endpoint before a received-success state; an owner-authorized launch test must appear in Verified submissions and the actual inbox. No synthetic test is evidence of a customer. Failure state keeps input in page memory for correction/retry and offers phone/WhatsApp; do not write contact details to analytics/local storage.

## Exact owner approval checklist

1. At [Netlify](https://app.netlify.com/), select project whose domain is hidayetipirinc.com; confirm actual plan/limits/cost and form detection state.
2. Approve minimal fields, notice/lawful basis/transfers, retention, operator access and whether native platform receipt semantics suffice or an idempotent receiver is required.
3. Confirm operational recipient hidayetiprinc@hotmail.com. Forms → Submission notifications → Add email notification. Assign Verified/Spam dashboard monitoring and deletion responsibility.
4. Authorize labeled test submissions only after implementation: accepted request appears in dashboard AND inbox, response reaches test sender, invalid/oversized/honeypot/duplicate cases handled, offline/server failure shows truthful error, mobile/keyboard UX works. Exclude tests from leads.
5. Approve activation only after receipt evidence. Keep WhatsApp/phone alternatives regardless of form.

No collected-data prototype is published: that would be an unapproved receiver or a form that cannot actually deliver. The feasible implementation is specified, while activation is blocked by real account and privacy decisions.
