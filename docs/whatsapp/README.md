# WhatsApp confirmation through WAPI

After a booking is saved, the site sends the parent one WhatsApp message from MADDspace's WAPI account. It:

- thanks them for their interest;
- lists the fields they filled in (class, day and time, studio, parent, phone, email, child, date of birth, message);
- for trial bookings, gives the link to **purchase their trial pass** (`TRIAL_PASS_URL`);
- tells them to reply to the message to speak to the team.

Example:

```text
Hi Jane, thank you for your interest in MADDspace. We have received your trial class request.

*Your details*
• Request: Trial
• Class: Dance: K-Pop
• When: Saturday, 12.00pm – 1.00pm
• Where: MADDspace Central
• Parent: Jane Tan
• Phone: 8123 4567
• Email: jane@example.com
• Child: Amy
• Age: 9

*Next step: purchase your trial pass to secure your slot.*
https://…

Have a question? Just reply to this message to speak to us.
```

## What MADDspace needs to supply

1. The WAPI **"send text message" endpoint** (a URL) and the **API token** for the account.
2. The names the endpoint uses for the phone number and the text, if they are not `to` and `body`.
3. The **trial pass purchase link**.

## Setup in Vercel

**Project → Settings → Environment Variables**, for Production and Preview, then redeploy:

| Variable | Value |
| --- | --- |
| `WAPI_URL` | the send-text endpoint |
| `WAPI_TOKEN` | the API token |
| `TRIAL_PASS_URL` | the purchase link |
| `WAPI_TO_FIELD` | only if the phone field is not `to` (for example `phone`) |
| `WAPI_TEXT_FIELD` | only if the text field is not `body` (for example `message`) |
| `WAPI_AUTH_SCHEME` | only if the token is not sent as `Bearer <token>`; leave empty to send the bare token |

The site sends `POST <WAPI_URL>` with `Authorization: Bearer <WAPI_TOKEN>` and a JSON body
`{ "to": "6581234567", "body": "<message>" }`. Eight-digit numbers get the `65` country code.

## Notes

- Until `WAPI_URL` and `WAPI_TOKEN` are set, no WhatsApp message is sent. The booking and the email still work.
- A WhatsApp failure never fails the booking. It is written to the Vercel function log.
- **Buttons.** A plain text message carries the purchase link as a tappable link, and "speak to us" is a reply in
  the same chat. Real tap buttons (a "Purchase trial pass" link button and a "Speak to us" button) need the
  provider's interactive or template message endpoint. On the official WhatsApp Business API, a message the
  business sends first must be a template that WhatsApp has approved. Once MADDspace confirms which WAPI
  product and plan they use, the message in `lib/notify.ts` can be switched to that format.
- The message wording lives in `lib/notify.ts`.
