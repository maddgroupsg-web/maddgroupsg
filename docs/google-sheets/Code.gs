/**
 * MADDspace bookings → Google Sheet, plus the confirmation email to the parent.
 * Paste into Extensions → Apps Script of the bookings sheet, set SECRET, then Deploy → New deployment → Web app
 * (Execute as: Me, Who has access: Anyone). Put the web app URL and the same SECRET into Vercel (see README.md).
 *
 * The email is sent from the Google account that owns this script, so deploy it from the MADDspace account
 * parents should hear from. The first deployment asks for permission to send email: allow it.
 */
const SECRET = "change-me-to-a-long-random-string";
const SHEET_NAME = "Trial bookings";
const SEND_EMAIL = true;                 // false = save the row only, send nothing
const FROM_NAME = "MADDspace";           // the sender name parents see
const STAFF_EMAIL = "";                  // optional: an address that gets a copy of every booking, e.g. "info@maddspace.com.sg"
const HEADERS = ["Submitted at", "Type", "Programme", "Day", "Time", "Location", "Ages", "Parent's name", "Phone", "Email", "Child's name", "Child's age", "Message", "Page", "Status", "Email sent"];
const TYPES = { trial: "Trial", waitlist: "Waitlist", audition: "Audition enquiry", consultation: "DSA consultation", enquiry: "Enquiry" };

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.secret !== SECRET) return json({ ok: false, error: "unauthorised" });

    // sendConfirmation never throws, so an email problem never loses a booking
    const emailed = sendConfirmation(data);
    getSheet().appendRow([
      new Date(data.submittedAt), TYPES[data.kind] || "Trial", data.programme, data.day, data.time,
      data.location, data.ages, data.parentName, "'" + data.phone, data.email, data.childName, data.childAge,
      data.message, data.page, "New", emailed ? "Yes" : "No",
    ]);
    return json({ ok: true, emailed: emailed });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

// Sends the email the website prepared (subject, HTML and plain text). Returns true when it went out.
function sendConfirmation(data) {
  const mail = data.mail;
  if (!SEND_EMAIL || !mail || !mail.to || !mail.subject) return false;
  try {
    const options = { name: FROM_NAME, htmlBody: mail.html };
    if (mail.replyTo) options.replyTo = mail.replyTo;
    if (STAFF_EMAIL) options.bcc = STAFF_EMAIL;
    MailApp.sendEmail(mail.to, mail.subject, mail.text || "", options);
    return true;
  } catch (err) {
    console.error("Confirmation email not sent: " + err);
    return false;
  }
}

function getSheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = book.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  return sheet;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
