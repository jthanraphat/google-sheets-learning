import { GOOGLE_SCRIPT_WEB_APP_URL, isGoogleSheetsConfigured } from '../config';
import { UNITS } from '../data/curriculum';

export function formatThaiTimestamp(date = new Date()) {
  try {
    return date.toLocaleString('th-TH', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
  } catch {
    return date.toISOString();
  }
}

export function buildSubmissionPayload({ profile, stats, score, total }) {
  const passedUnitLabels = UNITS.filter((u) => stats.units?.[u.id]?.done).map(
    (u) => `หน่วยที่ ${u.number}`
  );

  const completedUnitsSummary =
    passedUnitLabels.length > 0
      ? `${stats.completedUnits}/${stats.availableUnits} หน่วย (${passedUnitLabels.join(', ')})`
      : `0/${stats.availableUnits} หน่วย (ยังไม่มีหน่วยที่ผ่านครบ)`;

  const percentage = Math.round((score / total) * 1000) / 10; // e.g., 86.7

  const departmentName = (profile.department || profile.major || '').trim();

  return {
    timestamp: formatThaiTimestamp(),
    studentId: profile.studentId.trim(),
    fullName: profile.fullName.trim(),
    classLevel: (profile.classLevel || 'ปวช.1').trim(),
    major: departmentName,
    department: departmentName,
    completedUnits: completedUnitsSummary,
    postTestScore: `${score}/${total}`,
    percentage,
  };
}

/**
 * ส่งผลการเรียนแบบ JSON ไปยัง Google Apps Script Web App
 * หมายเหตุ: ใช้ Content-Type: text/plain;charset=utf-8 เพื่อหลีกเลี่ยง CORS Preflight
 * ซึ่ง Google Apps Script doPost(e) จะอ่าน JSON จาก e.postData.contents ได้อย่างถูกต้อง
 */
export async function submitResultsToGoogleSheets(payload) {
  if (!isGoogleSheetsConfigured()) {
    await new Promise((resolve) => setTimeout(resolve, 650));
    return {
      ok: true,
      mode: 'demo',
      message: 'โหมดทดสอบ: บันทึกข้อมูลสำเร็จ',
      detail:
        'ระบบจำลองการส่งข้อมูลเรียบร้อย (ยังไม่ได้ตั้งค่า GOOGLE_SCRIPT_WEB_APP_URL จริงในไฟล์ src/config.js)',
      payload,
    };
  }

  try {
    const response = await fetch(GOOGLE_SCRIPT_WEB_APP_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    let data = null;
    try {
      data = await response.json();
    } catch {
      data = { status: 'success' };
    }

    if (data?.status === 'error') {
      throw new Error(data.message || 'Google Apps Script ตอบกลับว่าเกิดข้อผิดพลาด');
    }

    return {
      ok: true,
      mode: 'live',
      message: 'ส่งผลการเรียนเข้า Google Sheets ของครูผู้สอนเรียบร้อยแล้ว!',
      detail: 'ข้อมูลของคุณถูกบันทึกลงในแผ่นงาน "ผลการเรียน_GoogleSheets" แล้ว',
      payload,
    };
  } catch (err) {
    return {
      ok: false,
      mode: 'live',
      message: 'ไม่สามารถเชื่อมต่อ Google Sheets ได้ในขณะนี้',
      detail: `กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ต หรือแจ้งครูผู้สอนตรวจสอบ Web App URL (${err.message})`,
      payload,
    };
  }
}
