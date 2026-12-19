/**
 * Copies Inteople internship applications into Google Drive and a Google Sheet.
 * Paste into a project at script.google.com. Steps: docs/DRIVE_SYNC.md.
 *
 * Script Properties (Project Settings):
 *   CAREERS_SECRET  required; the same value as GOOGLE_SYNC_SECRET in Netlify
 *   SHEET_LABEL     optional; e.g. TEST, added to the folder and sheet names
 *   FOLDER_ID, SHEET_ID  written by this script
 *
 * Nothing here changes sharing: the folder, files and sheet stay private.
 */

var FOLDER_NAME = "Internship 2027 Applications";
var SHEET_NAME = "Internship 2027 – Applications";
var TIME_ZONE = "Asia/Dhaka";

// [header, field sent by the website, column width]. Add your own columns only
// to the right of these.
var COLUMNS = [
  ["Submitted at (Dhaka)", "submittedAt", 140],
  ["Reference ID", "ref", 130],
  ["Name", "fullName", 170],
  ["Email", "email", 210],
  ["Phone", "phone", 130],
  ["University", "university", 200],
  ["Degree / year", "degree", 160],
  ["Graduation", "graduation", 100],
  ["Primary role", "primaryTrack", 170],
  ["Second role", "secondTrack", 170],
  ["Aptitude score", "aptitudeScore", 90],
  ["Role score", "trackScore", 90],
  ["Total", "totalScore", 70],
  ["GitHub", "github", 200],
  ["Portfolio", "portfolio", 200],
  ["LinkedIn", "linkedin", 200],
  ["Start date", "startDate", 100],
  ["How heard", "source", 100],
  ["utm_source", "utm_source", 100],
  ["utm_medium", "utm_medium", 100],
  ["utm_campaign", "utm_campaign", 120],
  ["Environment", "environment", 100],
  ["CV", "cvUrl", 200],
  ["Folder", "folderUrl", 200],
  ["Project", "project", 360],
  ["Why this role", "why", 360],
  ["Writing task", "writingTask", 360],
  ["Location during internship", "location", 200],
];

// Columns that exist in every sheet. Later ones are added by updateHeader_.
var FIRST_COLUMNS = 26;

var FILES = {
  cv: ["cv.pdf", "application/pdf"],
  photo: ["photo.jpg", "image/jpeg"],
  poster: ["poster.jpg", "image/jpeg"],
};

/** Run once from the editor: grants permissions and creates folder and sheet. */
function setup() {
  var target = targets_();
  Logger.log("Folder: " + target.folder.getUrl());
  Logger.log("Sheet: " + target.sheet.getParent().getUrl());
}

function doPost(e) {
  try {
    var body = JSON.parse(e.postData.contents);
    var secret =
      PropertiesService.getScriptProperties().getProperty("CAREERS_SECRET");
    if (!secret || body.secret !== secret)
      return reply_({ ok: false, error: "unauthorised" });

    // One at a time, so a retry can never add a second row or folder.
    var lock = LockService.getScriptLock();
    lock.waitLock(30000);
    try {
      return reply_(save_(body.application, body.files || {}));
    } finally {
      lock.releaseLock();
    }
  } catch (error) {
    console.error(error);
    return reply_({ ok: false, error: String(error) });
  }
}

function save_(application, files) {
  var ref = application && application.ref;
  if (!/^INT27-[2-9A-Z]{8}$/.test(ref) || !files.cv)
    throw new Error("Bad request");

  var target = targets_();
  var sheet = target.sheet;
  var found = sheet
    .getRange("B:B")
    .createTextFinder(ref)
    .matchEntireCell(true)
    .findNext();
  if (found) {
    var column = columnOf_("folderUrl");
    var url = sheet.getRange(found.getRow(), column).getValue();
    return { ok: true, row: found.getRow(), folderUrl: url };
  }

  var name = ref + " – " + application.fullName;
  var existing = target.folder.getFoldersByName(name);
  var folder = existing.hasNext()
    ? existing.next()
    : target.folder.createFolder(name);

  var values = {};
  Object.keys(application).forEach(function (key) {
    values[key] = application[key];
  });
  values.folderUrl = folder.getUrl();
  Object.keys(FILES).forEach(function (kind) {
    if (!files[kind]) return;
    var file = saveFile_(folder, ref + "-" + FILES[kind][0], kind, files[kind]);
    if (kind === "cv") values.cvUrl = file.getUrl();
  });

  sheet.appendRow(
    COLUMNS.map(function (entry) {
      var field = entry[1];
      if (field === "submittedAt") return new Date(values[field]);
      return text_(values[field]);
    })
  );
  var row = sheet.getLastRow();
  sheet.getRange(row, 1).setNumberFormat("yyyy-mm-dd hh:mm");
  return { ok: true, row: row, folderUrl: values.folderUrl };
}

function saveFile_(folder, name, kind, base64) {
  var existing = folder.getFilesByName(name);
  if (existing.hasNext()) return existing.next();
  return folder.createFile(
    Utilities.newBlob(Utilities.base64Decode(base64), FILES[kind][1], name)
  );
}

/**
 * The apostrophe keeps applicant input as plain text: no formulas, and "3/5"
 * or "+880…" are not turned into dates or numbers. Links stay clickable.
 */
function text_(value) {
  var text = String(value === undefined || value === null ? "" : value);
  return !text || /^https?:\/\//i.test(text) ? text : "'" + text;
}

function columnOf_(field) {
  for (var i = 0; i < COLUMNS.length; i++)
    if (COLUMNS[i][1] === field) return i + 1;
  throw new Error("Unknown column " + field);
}

/** The Drive folder and sheet, created on first use. */
function targets_() {
  var properties = PropertiesService.getScriptProperties();
  var label = properties.getProperty("SHEET_LABEL");
  var suffix = label ? " (" + label + ")" : "";

  var folderId = properties.getProperty("FOLDER_ID");
  var folder =
    folderId && !isTrashed_(folderId) ? DriveApp.getFolderById(folderId) : null;
  if (!folder) {
    folder = DriveApp.createFolder(FOLDER_NAME + suffix);
    properties.setProperty("FOLDER_ID", folder.getId());
  }

  var sheetId = properties.getProperty("SHEET_ID");
  if (sheetId && !isTrashed_(sheetId)) {
    var current = SpreadsheetApp.openById(sheetId).getSheets()[0];
    updateHeader_(current);
    return { folder: folder, sheet: current };
  }

  var spreadsheet = SpreadsheetApp.create(SHEET_NAME + suffix);
  spreadsheet.setSpreadsheetTimeZone(TIME_ZONE);
  DriveApp.getFileById(spreadsheet.getId()).moveTo(folder);
  var sheet = spreadsheet.getSheets()[0];
  updateHeader_(sheet);
  sheet.setFrozenRows(1);
  properties.setProperty("SHEET_ID", spreadsheet.getId());
  return { folder: folder, sheet: sheet };
}

/**
 * Writes the header row of a new sheet, and brings an existing one up to date.
 * A column of your own that is in the way of a new one moves right.
 */
function updateHeader_(sheet) {
  var changed = false;
  COLUMNS.forEach(function (entry, i) {
    var column = i + 1;
    if (column > sheet.getMaxColumns()) sheet.insertColumnAfter(i);
    var cell = sheet.getRange(1, column);
    var title = cell.getValue();
    if (title === entry[0]) return;
    if (title && i >= FIRST_COLUMNS) {
      sheet.insertColumnBefore(column);
      cell = sheet.getRange(1, column);
    }
    cell.setValue(entry[0]).setFontWeight("bold");
    sheet.setColumnWidth(column, entry[2]);
    changed = true;
  });
  if (!changed) return;

  // The filter must span every column, or sorting would split rows apart.
  var filter = sheet.getFilter();
  if (filter) filter.remove();
  var width = Math.max(COLUMNS.length, sheet.getLastColumn());
  var all = sheet.getRange(1, 1, sheet.getMaxRows(), width);
  all.setWrapStrategy(SpreadsheetApp.WrapStrategy.CLIP).createFilter();
}

/** True if the item was deleted or moved to the bin. */
function isTrashed_(id) {
  try {
    return DriveApp.getFileById(id).isTrashed();
  } catch (error) {
    console.warn(error);
    return true;
  }
}

function reply_(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(
    ContentService.MimeType.JSON
  );
}
