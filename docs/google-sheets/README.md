# Bookings → Google Sheet and confirmation email

A parent can send a booking from two places:

- the **schedule page**, by clicking **Book a trial** or **Join waitlist** on a class;
- the form on each **ad landing page** (`/trial/singing`, `/trial/dance`, `/trial/idol-training`, `/trial/dsa`).

On submit the site calls `/api/book-trial`. It checks the details, then:

1. appends one row to a Google Sheet through a small Apps Script web app;
2. the same script **emails the parent a confirmation** from MADDspace's Google account;
3. the site sends the parent a **WhatsApp message** through MADDspace's WAPI account (see `docs/whatsapp/README.md`).

The email and the WhatsApp message both thank the parent, repeat what they filled in, link to the page where they
**purchase their trial pass** (trial bookings only) and tell them how to speak to the team.
The sheet URL, the secret, the purchase link and the WAPI token all stay on the server.

## One-time setup (about 10 minutes, done by MADDspace on their Google account)

Use the Google account parents should receive email from, for example the one behind info@maddspace.com.sg.

1. Create a Google Sheet, for example **MADDspace Trial Bookings**.
2. In the sheet: **Extensions → Apps Script**. Delete the sample code and paste in `Code.gs` from this folder.
3. Change `SECRET` at the top to a long random string (keep a copy).
   Optional: set `STAFF_EMAIL` to an address that should get a copy of every booking.
4. **Deploy → New deployment → Web app.** Execute as **Me**, Who has access **Anyone**.
   Authorise when asked. Google will ask for permission to edit the sheet and to **send email as you**: allow both.
5. Copy the **Web app URL** (ends in `/exec`).
6. In Vercel: **Project → Settings → Environment Variables**, add for Production and Preview:
   - `SHEETS_WEBHOOK_URL` = the web app URL
   - `SHEETS_WEBHOOK_SECRET` = the same secret as in step 3
   - `TRIAL_PASS_URL` = the link where parents purchase their trial pass
7. Redeploy the site. Submit one test booking with your own email and phone number. Check that a row appears in
   the **Trial bookings** tab and that the confirmation email arrives.

The tab and its header row are created on the first booking. **Status** starts as "New" so the team can track
follow-ups. **Email sent** says whether the confirmation email went out. **Type** is Trial, Waitlist,
Audition enquiry (Idol Training page) or DSA consultation (DSA page). **Page** shows which page the booking came from.

## Notes

- Until `SHEETS_WEBHOOK_URL` and `SHEETS_WEBHOOK_SECRET` are set, the form shows an error and offers to send the
  same details on WhatsApp.
- Until `TRIAL_PASS_URL` is set, the messages say the team will send the purchase link.
- To stop the emails without touching the site, set `SEND_EMAIL = false` in the script and deploy a new version.
- Google limits how many emails an account can send per day (about 100 on a free account, 1,500 on Workspace).
- Spam guards: a hidden field bots fill, and submissions faster than 3 seconds are ignored.
- If the script is edited later, use **Deploy → Manage deployments → Edit → New version** so the URL stays the same.
  If the script was deployed before the email was added, Google asks for the new email permission on that step.
- Phone numbers are stored as text so leading `+65` is kept.
- The email wording lives in `lib/notify.ts` in the website code.
