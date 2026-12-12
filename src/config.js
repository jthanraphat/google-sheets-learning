/**
 * การตั้งค่าเชื่อมต่อ Google Apps Script Web App สำหรับบันทึกผลการเรียนลง Google Sheets
 *
 * วิธีตั้งค่า:
 * 1. ทำตามขั้นตอนในไฟล์ SETUP_GOOGLE_SHEETS.md
 * 2. นำ Web App URL ที่ได้จากการ Deploy (ขึ้นต้นด้วย https://script.google.com/macros/s/...)
 *    มาวางแทนข้อความด้านล่างนี้
 */
export const GOOGLE_SCRIPT_WEB_APP_URL = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE';

/**
 * ตรวจสอบว่าครูผู้สอนได้นำ Web App URL จริงมาตั้งค่าแล้วหรือยัง
 */
export function isGoogleSheetsConfigured() {
  const url = (GOOGLE_SCRIPT_WEB_APP_URL || '').trim();
  return (
    url.length > 0 &&
    !url.includes('YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE') &&
    url.startsWith('https://')
  );
}
