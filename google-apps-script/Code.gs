/**
 * Google Apps Script สำหรับรับผลการเรียนจากเว็บแอป "Google Sheets สำหรับผู้เริ่มต้น (ระดับ ปวช.)"
 * และบันทึกลงในแผ่นงานชื่อ "ผลการเรียน_GoogleSheets" โดยอัตโนมัติ
 *
 * วิธีติดตั้ง: ดูคู่มือในไฟล์ SETUP_GOOGLE_SHEETS.md
 */

var SHEET_NAME = 'ผลการเรียน_GoogleSheets';

var HEADERS = [
  'วันที่/เวลา',
  'รหัสนักศึกษา',
  'ชื่อ-นามสกุล',
  'ระดับชั้น',
  'สาขาวิชา',
  'ความคืบหน้าบทเรียน',
  'คะแนน Post-Test',
  'ร้อยละ',
];

/**
 * สร้างหรือดึงแผ่นงาน "ผลการเรียน_GoogleSheets" พร้อมสร้างหัวตารางอัตโนมัติถ้ายังว่าง
 */
function getOrCreateResultsSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  // หากแถวแรกยังว่าง ให้สร้างหัวตารางและตกแต่งสีเขียว Google Sheets อัตโนมัติ
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange
      .setBackground('#188038')
      .setFontColor('#FFFFFF')
      .setFontWeight('bold')
      .setHorizontalAlignment('center')
      .setVerticalAlignment('middle');
    sheet.setRowHeight(1, 34);
    sheet.setFrozenRows(1);

    // ตั้งความกว้างคอลัมน์ให้สวยงามอ่านง่าย
    var widths = [165, 130, 200, 110, 190, 260, 125, 95];
    for (var i = 0; i < widths.length; i++) {
      sheet.setColumnWidth(i + 1, widths[i]);
    }
  }

  return sheet;
}

/**
 * สร้าง JSON Response ที่รองรับการทำงานกับเว็บแอป (CORS-friendly)
 * หมายเหตุ: ฝั่งเว็บแอปส่ง POST ด้วย Content-Type: text/plain;charset=utf-8
 * เพื่อไม่ให้เกิด CORS Preflight (OPTIONS) ซึ่ง Google Apps Script ไม่รองรับโดยตรง
 */
function createJsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

/**
 * Endpoint ทดสอบสถานะ (เปิด Web App URL ในเบราว์เซอร์เพื่อเช็กว่า Deploy สำเร็จ)
 */
function doGet() {
  return createJsonResponse({
    status: 'ok',
    message: 'Google Sheets EdTech Results API พร้อมใช้งานแล้ว',
    sheetName: SHEET_NAME,
  });
}

/**
 * รับข้อมูล JSON จากเว็บแอปด้วย method POST แล้วบันทึกลงแถวใหม่
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    // ป้องกันข้อมูลชนกันกรณีนักเรียนทั้งห้องกดส่งคะแนนพร้อมกัน
    lock.waitLock(10000);

    var rawBody = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var data = JSON.parse(rawBody);

    var sheet = getOrCreateResultsSheet();

    // ใช้วันเวลาที่ส่งมาจากเว็บแอป หรือเวลาปัจจุบันของเซิร์ฟเวอร์หากไม่ได้ส่งมา
    var timestamp =
      data.timestamp ||
      Utilities.formatDate(new Date(), 'Asia/Bangkok', 'dd/MM/yyyy HH:mm:ss');

    var studentId = data.studentId ? String(data.studentId).trim() : '';
    var fullName = data.fullName ? String(data.fullName).trim() : '';
    var classLevel = data.classLevel ? String(data.classLevel).trim() : '';
    var major = data.major
      ? String(data.major).trim()
      : data.department
      ? String(data.department).trim()
      : '';
    var completedUnits = data.completedUnits ? String(data.completedUnits) : '';
    var postTestScore = data.postTestScore ? String(data.postTestScore) : '';
    var percentage =
      data.percentage !== undefined && data.percentage !== null
        ? Number(data.percentage)
        : 0;

    // ใส่เครื่องหมาย ' หน้า studentId และ postTestScore เพื่อป้องกัน Google Sheets
    // แปลงรหัสนักศึกษาเป็นเลขยกกำลัง หรือแปลง "12/15" เป็นวันที่โดยอัตโนมัติ
    var nextRow = [
      timestamp,
      "'" + studentId,
      fullName,
      classLevel,
      major,
      completedUnits,
      "'" + postTestScore,
      percentage + '%',
    ];

    sheet.appendRow(nextRow);

    // จัดตำแหน่งคอลัมน์คะแนนและร้อยละให้อยู่กึ่งกลาง
    var lastRow = sheet.getLastRow();
    sheet.getRange(lastRow, 1, 1, 2).setHorizontalAlignment('center');
    sheet.getRange(lastRow, 4, 1, 1).setHorizontalAlignment('center');
    sheet.getRange(lastRow, 7, 1, 2).setHorizontalAlignment('center');

    return createJsonResponse({
      status: 'success',
      message: 'บันทึกผลการเรียนลง Google Sheets เรียบร้อยแล้ว',
      row: lastRow,
    });
  } catch (error) {
    return createJsonResponse({
      status: 'error',
      message: error && error.message ? error.message : 'เกิดข้อผิดพลาดในการบันทึกข้อมูล',
    });
  } finally {
    lock.releaseLock();
  }
}
