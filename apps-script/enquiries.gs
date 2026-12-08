// Paste into the CRM sheet: Extensions > Apps Script. Deploy > New deployment > Web app,
// "Execute as: Me", "Who has access: Anyone". Copy the Web app URL into app/components/config.ts.
// To update later: Deploy > Manage deployments > pencil > Version: New version > Deploy (the URL stays the same).
const TAB = "Enquiries";
const NOTIFY = "hello@it-clicked.com";
const HEADERS = ["Date", "Name", "Email", "What they need", "Message", "Status"];
const TYPES = ["Website", "Mobile app", "Desktop app", "CRM", "AI solution", "Dashboard", "Business advice", "SEO / AEO"];

// Limits per hour, across all visitors. Real enquiries stay far below these; a flood hits them.
// Nothing is ever thrown away: past the row limit an enquiry is still saved, but its Status says
// "Over limit - check" so spam is easy to spot and a real lead is never lost.
const MAX_ROWS_PER_HOUR = 30;
const MAX_EMAILS_PER_HOUR = 10; // past this, only the alert email is skipped
const DUPLICATE_WINDOW_SECONDS = 600; // the same name + email + message within 10 minutes is ignored

function clean(v, max) {
  const s = String(v == null ? "" : v).slice(0, max).trim();
  // stop a visitor's text from being run as a spreadsheet formula
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

// Counts events in the current clock hour. Returns the new count.
function bump(cache, name) {
  const key = name + "_" + Math.floor(Date.now() / 3600000);
  const n = Number(cache.get(key) || 0) + 1;
  cache.put(key, String(n), 7200);
  return n;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const d = JSON.parse(e.postData.contents);
    if (d.website) return out({ ok: true }); // honeypot: bots fill this, people never see it

    const name = clean(d.name, 200);
    const email = clean(d.email, 200);
    const message = clean(d.message, 5000);
    const type = TYPES.indexOf(d.type) >= 0 ? d.type : "Other";
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return out({ ok: false });

    const cache = CacheService.getScriptCache();

    const digest = Utilities.base64Encode(
      Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, [name, email, message].join("|").toLowerCase())
    );
    if (cache.get("dup_" + digest)) return out({ ok: true });
    cache.put("dup_" + digest, "1", DUPLICATE_WINDOW_SECONDS);

    const overLimit = bump(cache, "rows") > MAX_ROWS_PER_HOUR;

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(TAB);
    if (!sheet) {
      sheet = ss.insertSheet(TAB);
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    }
    sheet.appendRow([new Date(), name, email, type, message, overLimit ? "Over limit - check" : "New"]);

    if (!overLimit && bump(cache, "emails") <= MAX_EMAILS_PER_HOUR) {
      MailApp.sendEmail({
        to: NOTIFY,
        replyTo: email,
        subject: "New enquiry from " + name,
        body: "Name: " + name + "\nEmail: " + email + "\nNeed: " + type + "\n\n" + message,
      });
    }
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
