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

// Nicer headings for known fields, in the order they are first added:
// [field, heading, width, earlier headings]. A field that is not listed here
// still gets its own column, headed with the field name.
var KNOWN = [
  ["submittedAt", "Submitted at (Dhaka)", 140],
  ["ref", "Reference ID", 130],
  ["fullName", "Name", 170],
  ["email", "Email", 210],
  ["phone", "Phone", 130],
  ["location", "Location during internship", 200],
  ["university", "University", 200],
  ["degree", "Degree / year", 160],
  ["graduation", "Graduation", 100],
  ["primaryTrack", "Primary role", 170, ["Primary track"]],
  ["secondTrack", "Second role", 170, ["Second track"]],
  ["aptitudeScore", "Aptitude score", 90],
  ["trackScore", "Role score", 90, ["Track score"]],
  ["totalScore", "Total", 70],
  ["github", "GitHub", 200],
  ["portfolio", "Portfolio", 200],
  ["linkedin", "LinkedIn", 200],
  ["startDate", "Start date", 100],
  ["source", "How heard", 100],
  ["utm_source", "utm_source", 100],
  ["utm_medium", "utm_medium", 100],
  ["utm_campaign", "utm_campaign", 120],
  ["environment", "Environment", 100],
  ["cvUrl", "CV", 200],
  ["folderUrl", "Folder", 200],
  ["project", "Project", 360],
  ["why", "Why this role", 360, ["Why this track"]],
  ["writingTask", "Writing task", 360],
];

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
  var columns = columns_(sheet);
  var found =
    columns.ref &&
    sheet
      .getRange(1, columns.ref, sheet.getMaxRows(), 1)
      .createTextFinder(ref)
      .matchEntireCell(true)
      .findNext();
  if (found) {
    var url = columns.folderUrl
      ? sheet.getRange(found.getRow(), columns.folderUrl).getValue()
      : "";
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
  Object.keys(files).forEach(function (kind) {
    var file = saveFile_(folder, ref, kind, files[kind]);
    if (kind === "cv") values.cvUrl = file.getUrl();
  });

  columns = addColumns_(sheet, columns, Object.keys(values));
  var row = sheet.getLastRow() + 1;
  if (row > sheet.getMaxRows()) sheet.insertRowAfter(row - 1);
  // The reference goes in last: a row only counts once it is complete.
  Object.keys(values)
    .filter(function (field) {
      return field !== "ref";
    })
    .concat("ref")
    .forEach(function (field) {
      var cell = sheet.getRange(row, columns[field]);
      if (field !== "submittedAt") cell.setValue(text_(values[field]));
      else
        cell
          .setValue(new Date(values[field]))
          .setNumberFormat("yyyy-mm-dd hh:mm");
    });
  return { ok: true, row: row, folderUrl: values.folderUrl };
}

function saveFile_(folder, ref, kind, base64) {
  // "JVBE" is how a PDF starts in base64; the other uploads are JPEG photos.
  var pdf = base64.indexOf("JVBE") === 0;
  var name = ref + "-" + kind + (pdf ? ".pdf" : ".jpg");
  var existing = folder.getFilesByName(name);
  if (existing.hasNext()) return existing.next();
  var type = pdf ? "application/pdf" : "image/jpeg";
  return folder.createFile(
    Utilities.newBlob(Utilities.base64Decode(base64), type, name)
  );
}

/**
 * Which column holds which field: { field: column number }. The field name is
 * kept in the header cell's note, so headings can be renamed and columns moved.
 * Columns made by earlier versions are recognised by their heading.
 */
function columns_(sheet) {
  var columns = {};
  var width = sheet.getLastColumn();
  if (!width) return columns;
  // The header row is read once per request: each call to the sheet is slow.
  var header = sheet.getRange(1, 1, 1, width);
  var titles = header.getValues()[0];
  var notes = header.getNotes()[0];
  notes.forEach(function (note, i) {
    if (note) columns[note] = i + 1;
  });
  KNOWN.forEach(function (entry) {
    var field = entry[0];
    if (columns[field]) return;
    var names = [entry[1]].concat(entry[3] || []);
    for (var i = 0; i < titles.length; i++) {
      if (notes[i] || names.indexOf(titles[i]) < 0) continue;
      var cell = sheet.getRange(1, i + 1);
      cell.setNote(field);
      cell.setValue(entry[1]);
      notes[i] = field;
      columns[field] = i + 1;
      return;
    }
  });
  return columns;
}

/** Adds a column at the right-hand end for each field that has none. */
function addColumns_(sheet, columns, fields) {
  var known = KNOWN.map(function (entry) {
    return entry[0];
  });
  var missing = fields.filter(function (field) {
    return !columns[field];
  });
  if (!missing.length) return columns;
  // Known fields first, in their usual order, then anything new.
  missing.sort(function (a, b) {
    var x = known.indexOf(a);
    var y = known.indexOf(b);
    return (x < 0 ? known.length : x) - (y < 0 ? known.length : y);
  });

  var width = sheet.getLastColumn();
  missing.forEach(function (field) {
    var entry = KNOWN[known.indexOf(field)] || [field, field, 150];
    var column = ++width;
    if (column > sheet.getMaxColumns()) sheet.insertColumnAfter(column - 1);
    var cell = sheet.getRange(1, column);
    cell.setValue(text_(entry[1])).setNote(field).setFontWeight("bold");
    sheet.setColumnWidth(column, entry[2]);
    columns[field] = column;
  });
  sheet.setFrozenRows(1);

  // The filter must span every column, or sorting would split rows apart.
  var filter = sheet.getFilter();
  if (filter) filter.remove();
  var all = sheet.getRange(1, 1, sheet.getMaxRows(), width);
  all.setWrapStrategy(SpreadsheetApp.WrapStrategy.CLIP).createFilter();
  return columns;
}

/**
 * The apostrophe keeps applicant input as plain text: no formulas, and "3/5"
 * or "+880…" are not turned into dates or numbers. Links stay clickable.
 */
function text_(value) {
  if (value === undefined || value === null) return "";
  var text = typeof value === "object" ? JSON.stringify(value) : String(value);
  return !text || /^https?:\/\//i.test(text) ? text : "'" + text;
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
  if (sheetId && !isTrashed_(sheetId))
    return {
      folder: folder,
      sheet: SpreadsheetApp.openById(sheetId).getSheets()[0],
    };

  // The header row is written with the first application.
  var spreadsheet = SpreadsheetApp.create(SHEET_NAME + suffix);
  spreadsheet.setSpreadsheetTimeZone(TIME_ZONE);
  DriveApp.getFileById(spreadsheet.getId()).moveTo(folder);
  properties.setProperty("SHEET_ID", spreadsheet.getId());
  return { folder: folder, sheet: spreadsheet.getSheets()[0] };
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
