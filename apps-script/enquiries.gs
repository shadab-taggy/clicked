// Paste into the CRM sheet: Extensions > Apps Script. Deploy > New deployment > Web app,
// "Execute as: Me", "Who has access: Anyone". Copy the Web app URL into app/components/config.ts.
const TAB = "Enquiries";
const NOTIFY = "hello@it-clicked.com";
const HEADERS = ["Date", "Name", "Email", "What they need", "Message", "Status"];

function clean(v, max) {
  let s = String(v == null ? "" : v).slice(0, max);
  // stop a visitor's text from being run as a spreadsheet formula
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.website) return out({ ok: true }); // honeypot: bots fill this, people never see it

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(TAB);
    if (!sheet) {
      sheet = ss.insertSheet(TAB);
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    }

    const row = [new Date(), clean(d.name, 200), clean(d.email, 200), clean(d.type, 100), clean(d.message, 5000), "New"];
    sheet.appendRow(row);

    MailApp.sendEmail({
      to: NOTIFY,
      replyTo: row[2],
      subject: "New enquiry from " + row[1],
      body: "Name: " + row[1] + "\nEmail: " + row[2] + "\nNeed: " + row[3] + "\n\n" + row[4],
    });
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false });
  }
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
