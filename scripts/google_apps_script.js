/**
 * ======================================================================================
 * PHARMAC SOUTH 2027 - AUTOMATED GOOGLE SHEETS LEAD CAPTURE SYSTEM
 * ======================================================================================
 * Captures every form submission from the Pharmac South website (Exhibitors, Visitors,
 * Sponsorships, Contact Desk, VIP Tracked Invites, and Footer Newsletter Updates) and
 * logs all fields + UTM attribution in real time into your Google Spreadsheet.
 *
 * CATEGORIZED TABS AUTO-CREATED:
 * - "All Leads"            (Master chronological log of every submission)
 * - "Exhibitors"           (Stall bookings & space enquiries)
 * - "Visitors"             (Trade visitor registrations & VIP invite leads)
 * - "Sponsorship"          (Gold, Silver & Add-On sponsorship enquiries)
 * - "Contact & Inquiries"  (General enquiries from Contact Us page)
 * - "Newsletter & Updates" (Footer exhibition & speaker update subscribers)
 *
 * SETUP INSTRUCTIONS (5 MINUTES):
 * 1. Open https://sheets.google.com and create a new blank spreadsheet.
 *    Name it: "Pharmac South 2027 Website Leads"
 * 2. Top menu -> Extensions -> Apps Script.
 * 3. Delete any sample code, paste this entire script, and click Save (Ctrl+S).
 * 4. Optional: Select "initialSetup" in the toolbar dropdown and click Run to pre-build
 *    and format all tabs (grant permissions when prompted).
 * 5. Click Deploy -> New deployment -> Select type (gear icon) -> Web app.
 * 6. Set:
 *    - Description: "Pharmac South 2027 Lead Webhook"
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 7. Click Deploy, authorize if asked, and copy the Web app URL (ends with /exec).
 * 8. Paste that URL into `.env` on your VPS (and Vercel Environment Variables):
 *      GOOGLE_SHEETS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_ID/exec
 *      VITE_GOOGLE_SHEETS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_ID/exec
 * ======================================================================================
 */

var HEADERS = [
  "Timestamp (IST)",
  "Form Type",
  "Source / Origin",
  "Full Name",
  "First Name",
  "Last Name",
  "Email Address",
  "Mobile / Phone",
  "Company / Organization",
  "Designation / Title",
  "City",
  "Website",
  "Stall Size Required",
  "Stall Type (Shell / Bare)",
  "Sponsorship / Add-on Interest",
  "Products / Visitor Profile",
  "How Did You Hear About Us?",
  "Invited By Exhibitor",
  "UTM Source",
  "UTM Medium",
  "UTM Campaign",
  "UTM Content",
  "Landing Page URL",
  "Referrer",
  "Message / Requirements"
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var rawData = e && e.postData ? e.postData.contents : "";
    var data = {};

    if (rawData) {
      try {
        data = JSON.parse(rawData);
      } catch (parseErr) {
        data = (e && e.parameter) ? e.parameter : {};
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    var istTimestamp = Utilities.formatDate(new Date(), "Asia/Kolkata", "dd/MM/yyyy HH:mm:ss");

    var formType = (data.formType || "contact").toString().toLowerCase();
    var source = data.source || "Website Form";
    var firstName = (data.firstName || "").toString().trim();
    var lastName = (data.lastName || "").toString().trim();
    var fullName = (firstName + " " + lastName).trim() || data.name || "N/A";
    var email = (data.email || "N/A").toString().trim();
    var mobile = (data.mobile || data.phone || "N/A").toString().trim() || "N/A";
    var company = data.company || "N/A";
    var designation = data.designation || "N/A";
    var city = data.city || "N/A";
    var website = data.website || "N/A";
    var stallSize = data.stallSize || "N/A";
    var stallType = data.stallType || "N/A";
    var sponsorshipPackage = data.sponsorshipPackage || data.sponsorshipTier || "N/A";
    var productsOrProfile = data.productsOrProfile || "N/A";
    var heardFrom = data.heardFrom || "N/A";
    var invitedByExhibitor = data.invitingExhibitor || "N/A";
    var utmSource = data.utmSource || data.utm_source || "N/A";
    var utmMedium = data.utmMedium || data.utm_medium || "N/A";
    var utmCampaign = data.utmCampaign || data.utm_campaign || "N/A";
    var utmContent = data.utmContent || data.utm_content || "N/A";
    var landingPage = data.landingPage || data.landing_url || "N/A";
    var referrer = data.referrer || "N/A";
    var message = data.message || "N/A";

    // 15-second deduplication guard per formType + email + mobile
    var dedupeKey = (formType + "_" + email + "_" + mobile).toLowerCase().replace(/[^a-z0-9_]/gi, "");
    if (dedupeKey && dedupeKey.length > 3) {
      var cache = CacheService.getScriptCache();
      if (cache.get("ps_lead_" + dedupeKey)) {
        return ContentService.createTextOutput(JSON.stringify({
          status: "success",
          message: "Duplicate submission ignored within 15s window",
          timestamp: istTimestamp
        })).setMimeType(ContentService.MimeType.JSON);
      }
      cache.put("ps_lead_" + dedupeKey, "1", 15);
    }

    var rowValues = [
      istTimestamp,
      formType.toUpperCase(),
      source,
      fullName,
      firstName || "N/A",
      lastName || "N/A",
      email,
      mobile,
      company,
      designation,
      city,
      website,
      stallSize,
      stallType,
      sponsorshipPackage,
      productsOrProfile,
      heardFrom,
      invitedByExhibitor,
      utmSource,
      utmMedium,
      utmCampaign,
      utmContent,
      landingPage,
      referrer,
      message
    ];

    // 1. Always append to "All Leads"
    var masterSheet = getOrCreateSheet(spreadsheet, "All Leads", "#0B1F3A");
    masterSheet.appendRow(rowValues);
    formatNewRow(masterSheet);

    // 2. Append to dedicated category tab
    var targetTabName = "Contact & Inquiries";
    var tabThemeColor = "#D97706";

    if (formType === "exhibitor") {
      targetTabName = "Exhibitors";
      tabThemeColor = "#176B87";
    } else if (formType === "visitor") {
      targetTabName = "Visitors";
      tabThemeColor = "#059669";
    } else if (formType === "sponsorship") {
      targetTabName = "Sponsorship";
      tabThemeColor = "#7C3AED";
    } else if (formType === "newsletter") {
      targetTabName = "Newsletter & Updates";
      tabThemeColor = "#1E40AF";
    }

    var categorySheet = getOrCreateSheet(spreadsheet, targetTabName, tabThemeColor);
    categorySheet.appendRow(rowValues);
    formatNewRow(categorySheet);

    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      message: "Lead recorded successfully in Google Sheets",
      timestamp: istTimestamp,
      category: targetTabName
    })).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({
    status: "active",
    message: "Pharmac South 2027 Google Sheets Lead Webhook is active.",
    timestamp: Utilities.formatDate(new Date(), "Asia/Kolkata", "dd/MM/yyyy HH:mm:ss")
  })).setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet(spreadsheet, sheetName, headerColor) {
  var sheet = spreadsheet.getSheetByName(sheetName);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(sheetName);
    sheet.appendRow(HEADERS);

    var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight("bold");
    headerRange.setFontColor("#FFFFFF");
    headerRange.setBackground(headerColor || "#0B1F3A");
    headerRange.setFontSize(10);
    headerRange.setFontFamily("Arial");
    headerRange.setVerticalAlignment("middle");
    headerRange.setHorizontalAlignment("center");

    sheet.setFrozenRows(1);
    sheet.setRowHeight(1, 36);

    for (var i = 1; i <= HEADERS.length; i++) {
      sheet.autoResizeColumn(i);
    }
  }
  return sheet;
}

function formatNewRow(sheet) {
  var lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    var range = sheet.getRange(lastRow, 1, 1, HEADERS.length);
    range.setFontFamily("Arial");
    range.setFontSize(9);
    range.setVerticalAlignment("middle");
    sheet.setRowHeight(lastRow, 28);
    range.setBackground(lastRow % 2 === 0 ? "#F8FAFC" : "#FFFFFF");
  }
}

function initialSetup() {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  getOrCreateSheet(spreadsheet, "All Leads", "#0B1F3A");
  getOrCreateSheet(spreadsheet, "Exhibitors", "#176B87");
  getOrCreateSheet(spreadsheet, "Visitors", "#059669");
  getOrCreateSheet(spreadsheet, "Sponsorship", "#7C3AED");
  getOrCreateSheet(spreadsheet, "Contact & Inquiries", "#D97706");
  getOrCreateSheet(spreadsheet, "Newsletter & Updates", "#1E40AF");
  Logger.log("All Pharmac South 2027 Google Sheet tabs initialized.");
}
