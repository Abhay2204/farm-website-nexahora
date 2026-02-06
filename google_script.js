function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  // Parse JSON data from request body
  var data = JSON.parse(e.postData.contents);

  // Get current date and time
  var now = new Date();
  var date = Utilities.formatDate(now, Session.getScriptTimeZone(), "yyyy-MM-dd");
  var time = Utilities.formatDate(now, Session.getScriptTimeZone(), "HH:mm:ss");

  // Generate unique ID (Timestamp + Random)
  var id = now.getTime().toString() + Math.floor(Math.random() * 1000);

  // Append row with new fields
  // Columns: ID | Date | Time | First Name | Last Name | Email | Phone | Subject | Message | Source
  sheet.appendRow([
    id,
    date,
    time,
    data.firstName || '',
    data.lastName || '',
    data.email || '',
    data.phone || '',
    data.subject || '',
    data.message || '',
    data.source || 'Unknown'
  ]);

  // Return success response
  return ContentService.createTextOutput(JSON.stringify({ "result": "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}
