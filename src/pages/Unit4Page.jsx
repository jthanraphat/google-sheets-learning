import { useState, useRef, useEffect } from 'react';
import {
  FileSpreadsheet,
  Cloud,
  Combine,
  BadgeDollarSign,
  PaintBucket,
  Check,
  BookOpen,
  Plus,
  Lightbulb,
} from 'lucide-react';
import MissionChecklist from '../components/MissionChecklist';

const PROJECT_ROWS = [
  { row: 3, code: 'PJ-01', title: 'เว็บขายขนมไทยออนไลน์', budget: 1200, score: 82 },
  { row: 4, code: 'PJ-02', title: 'ระบบเช็คชื่อเข้าแถว QR', budget: 850, score: 42 },
  { row: 5, code: 'PJ-03', title: 'บัญชีรายรับ-รายจ่ายร้านค้า', budget: 2400, score: 76 },
  { row: 6, code: 'PJ-04', title: 'แคตตาล็อกสินค้าสหกรณ์', budget: 600, score: 38 },
  { row: 7, code: 'PJ-05', title: 'สื่อการสอนแอนิเมชัน 2D', budget: 1500, score: 91 },
];

export default function Unit4Page({
  unitProgress,
  allDone,
  onCompleteMission,
  onResetProgress,
  onNavigate,
}) {
  const [isMerged, setIsMerged] = useState(false);
  const [isCurrency, setIsCurrency] = useState(false);
  const [isConditionalOn, setIsConditionalOn] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const toastTimerRef = useRef(null);

  const showToast = (msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 3200);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleToggleMerge = () => {
    const next = !isMerged;
    setIsMerged(next);
    if (next) {
      if (!unitProgress.mergeHeader) {
        onCompleteMission('unit4', 'mergeHeader');
        showToast('สำเร็จข้อ 1! ผสานเซลล์หัวเรื่อง A1:D1 และจัดกึ่งกลางเรียบร้อย');
      } else {
        showToast('ผสานเซลล์หัวเรื่อง A1:D1 แล้ว');
      }
    }
  };

  const handleToggleCurrency = () => {
    const next = !isCurrency;
    setIsCurrency(next);
    if (next) {
      if (!unitProgress.currencyFormat) {
        onCompleteMission('unit4', 'currencyFormat');
        showToast('สำเร็จข้อ 2! จัดรูปแบบคอลัมน์งบประมาณเป็นสกุลเงินบาท (฿) เรียบร้อย');
      } else {
        showToast('เปิดรูปแบบสกุลเงินบาท (฿) แล้ว');
      }
    }
  };

  const handleToggleConditional = () => {
    const next = !isConditionalOn;
    setIsConditionalOn(next);
    if (next) {
      if (!unitProgress.conditionalFormat) {
        onCompleteMission('unit4', 'conditionalFormat');
        showToast('สำเร็จข้อ 3! ไฮไลต์สีเงื่อนไข (< 50 สีแดง, ≥ 50 สีเขียว) เรียบร้อย');
      } else {
        showToast('เปิดใช้งานสีเงื่อนไข (Conditional Formatting) แล้ว');
      }
    }
  };

  const handleResetSandbox = () => {
    setIsMerged(false);
    setIsCurrency(false);
    setIsConditionalOn(false);
    onResetProgress('unit4');
    showToast('รีเซ็ตตารางฝึกปฏิบัติหน่วยที่ 4 เรียบร้อย');
  };

  const formatBudget = (num) => {
    if (!isCurrency) return String(num);
    return `฿${num.toLocaleString('th-TH', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const missions = [
    {
      id: 'mergeHeader',
      title: 'ผสานเซลล์หัวเรื่อง (Merge cells)',
      hint: 'กดปุ่ม "ผสานเซลล์ A1:D1 (Merge cells)" เพื่อให้ชื่อรายงานอยู่กึ่งกลางสวยงาม',
      done: unitProgress.mergeHeader,
    },
    {
      id: 'currencyFormat',
      title: 'จัดรูปแบบสกุลเงินบาท (Currency ฿)',
      hint: 'กดปุ่ม "สกุลเงินบาท (฿)" เพื่อเปลี่ยนตัวเลขดิบในคอลัมน์ C ให้มีเครื่องหมาย ฿ และทศนิยม',
      done: unitProgress.currencyFormat,
    },
    {
      id: 'conditionalFormat',
      title: 'ใส่สีเงื่อนไข (Conditional formatting)',
      hint: 'กดปุ่ม "ไฮไลต์สีเงื่อนไข (คะแนน < 50)" เพื่อให้ระบบระบายสีแดงเตือนคะแนนที่ต้องสอบซ่อมอัตโนมัติ',
      done: unitProgress.conditionalFormat,
    },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Unit Header */}
      <header className="rounded-3xl border border-[#CEEAD6] bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#188038]">
          <span className="rounded-full bg-[#E6F4EA] px-3 py-1">หน่วยที่ 4</span>
          <span className="text-slate-400">•</span>
          <span>Formatting &amp; Conditional Formatting</span>
        </div>
        <h1 className="mt-2.5 text-2xl font-bold text-slate-900 sm:text-3xl">
          การจัดรูปแบบตารางและสีเงื่อนไข (Formatting)
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          ตารางที่มีข้อมูลครบแต่ตัวหนังสือติดกันเป็นพืดจะอ่านยากมาก มาฝึกแต่งตารางให้ดูเหมือนมืออาชีพด้วย{' '}
          <strong>Merge cells (ผสานเซลล์)</strong>, <strong>Number Format (รูปแบบสกุลเงิน ฿)</strong>{' '}
          และ <strong>Conditional Formatting (เปลี่ยนสีอัตโนมัติตามเงื่อนไข)</strong>
        </p>

        {/* Concept Cards */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#188038]">
              <Combine className="h-4 w-4" />
              Merge cells (ผสานเซลล์)
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              รวมหลายเซลล์ติดกันเป็นช่องใหญ่ช่องเดียว เหมาะสำหรับทำหัวเรื่องรายงานด้านบนสุดของตาราง
            </p>
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#188038]">
              <BadgeDollarSign className="h-4 w-4" />
              Format &gt; Number &gt; Currency
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              ห้ามพิมพ์คำว่า &ldquo;บาท&rdquo; ปนในช่องตัวเลข เพราะจะคำนวณไม่ได้! ให้ใช้การจัดรูปแบบสกุลเงิน (฿) แทน
            </p>
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#188038]">
              <PaintBucket className="h-4 w-4" />
              Conditional formatting
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              สั่งให้ Google Sheets ระบายสีอัตโนมัติตามกฎ เช่น คะแนนต่ำกว่า 50 ให้เป็นสีแดงทันที
            </p>
          </div>
        </div>
      </header>

      {/* Mission Checklist */}
      <MissionChecklist
        unitTitle="หน่วยที่ 4"
        missions={missions}
        allDone={allDone}
        onResetSandbox={handleResetSandbox}
        nextActionLabel="ไปต่อหน่วยที่ 5"
        onNextAction={() => onNavigate('unit5')}
      />

      {/* Toast Feedback */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="animate-pop-in flex items-center gap-2 rounded-xl border border-[#188038]/30 bg-[#188038] px-4 py-3 text-sm font-medium text-white shadow-md"
        >
          <Check className="h-4 w-4 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Interactive Google Sheets Sandbox */}
      <section className="overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-md">
        <div className="border-b border-slate-200 bg-[#F9FBFD] px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#188038] text-white">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-900">
                  งบประมาณและคะแนนโครงงาน_ปวช1
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <Cloud className="h-4 w-4 text-[#188038]" />
                  <span className="hidden sm:inline">บันทึกแล้ว</span>
                </span>
              </div>
              <div className="mt-0.5 flex flex-wrap gap-3 text-xs text-slate-600">
                <span>File</span>
                <span>Edit</span>
                <span>View</span>
                <span>Insert</span>
                <span className="rounded bg-[#E6F4EA] px-1.5 font-bold text-[#188038]">
                  Format
                </span>
                <span>Data</span>
              </div>
            </div>
          </div>

          {/* Formatting Action Toolbar */}
          <div className="mt-3 flex flex-wrap items-center gap-2.5 rounded-xl border border-slate-200 bg-[#EDF2FA] p-2.5">
            <button
              type="button"
              data-testid="unit4-merge-btn"
              onClick={handleToggleMerge}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold shadow-xs transition-all active:scale-[0.98] sm:text-sm ${
                isMerged
                  ? 'bg-[#188038] text-white'
                  : 'border border-slate-300 bg-white text-slate-800 hover:border-[#188038] hover:bg-[#E6F4EA]/60'
              }`}
            >
              <Combine className="h-4 w-4" />
              ผสานเซลล์ A1:D1 (Merge cells)
            </button>

            <button
              type="button"
              data-testid="unit4-currency-btn"
              onClick={handleToggleCurrency}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold shadow-xs transition-all active:scale-[0.98] sm:text-sm ${
                isCurrency
                  ? 'bg-[#188038] text-white'
                  : 'border border-slate-300 bg-white text-slate-800 hover:border-[#188038] hover:bg-[#E6F4EA]/60'
              }`}
            >
              <BadgeDollarSign className="h-4 w-4" />
              สกุลเงินบาท (Currency ฿)
            </button>

            <button
              type="button"
              data-testid="unit4-conditional-btn"
              onClick={handleToggleConditional}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold shadow-xs transition-all active:scale-[0.98] sm:text-sm ${
                isConditionalOn
                  ? 'bg-[#188038] text-white'
                  : 'border border-slate-300 bg-white text-slate-800 hover:border-[#188038] hover:bg-[#E6F4EA]/60'
              }`}
            >
              <PaintBucket className="h-4 w-4" />
              ไฮไลต์สีเงื่อนไข (คะแนน &lt; 50)
            </button>
          </div>
        </div>

        {/* Active Conditional Formatting Rule Pill */}
        {isConditionalOn && (
          <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2 text-xs">
            <span className="font-bold text-slate-700">กฎสีเงื่อนไขที่เปิดใช้อยู่ (D3:D7):</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-2.5 py-0.5 font-semibold text-rose-700">
              <span className="h-2 w-2 rounded-full bg-rose-500" />
              Less than 50 → สีแดง (ต้องสอบซ่อม)
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F4EA] px-2.5 py-0.5 font-semibold text-[#137333]">
              <span className="h-2 w-2 rounded-full bg-[#188038]" />
              50 ขึ้นไป → สีเขียว (ผ่านเกณฑ์)
            </span>
          </div>
        )}

        {/* Spreadsheet Grid */}
        <div className="overflow-x-auto sheet-scroll bg-white">
          <table className="w-full min-w-[580px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#F8F9FA] text-xs font-bold text-slate-600 select-none">
                <th className="w-12 border-b border-r border-slate-300 bg-[#F1F3F4] py-2 text-center" />
                <th className="w-24 border-b border-r border-slate-300 py-2 text-center">A</th>
                <th className="border-b border-r border-slate-300 py-2 text-center">B</th>
                <th className="w-40 border-b border-r border-slate-300 py-2 text-center">C</th>
                <th className="w-40 border-b border-r border-slate-300 py-2 text-center">D</th>
              </tr>
            </thead>
            <tbody>
              {/* Row 1: Title row (Unmerged vs Merged A1:D1) */}
              <tr>
                <td className="border-b border-r border-slate-300 bg-[#F8F9FA] py-3 text-center text-xs font-bold text-slate-600">
                  1
                </td>
                {isMerged ? (
                  <td
                    colSpan={4}
                    data-testid="unit4-merged-header"
                    className="border-b border-r border-[#CEEAD6] bg-[#188038] px-4 py-3 text-center text-base font-bold text-white transition-all"
                  >
                    รายงานงบประมาณและคะแนนโครงงาน ปวช.1 (Merged A1:D1)
                  </td>
                ) : (
                  <>
                    <td className="max-w-[96px] overflow-hidden text-ellipsis whitespace-nowrap border-b border-r border-slate-200 bg-amber-50/70 px-2 py-3 text-xs font-bold text-slate-800">
                      รายงานงบประมาณและคะแนนโครงงาน ปวช.1
                    </td>
                    <td className="border-b border-r border-slate-200 bg-amber-50/30 px-3 py-3 text-xs italic text-slate-400">
                      (B1 ว่าง)
                    </td>
                    <td className="border-b border-r border-slate-200 bg-amber-50/30 px-3 py-3 text-xs italic text-slate-400">
                      (C1 ว่าง)
                    </td>
                    <td className="border-b border-r border-slate-200 bg-amber-50/30 px-3 py-3 text-xs italic text-slate-400">
                      (D1 ว่าง)
                    </td>
                  </>
                )}
              </tr>

              {/* Row 2: Column Headers */}
              <tr className="bg-slate-100/80 text-xs font-bold text-slate-800 sm:text-sm">
                <td className="border-b border-r border-slate-300 bg-[#F8F9FA] py-2.5 text-center text-xs font-bold text-slate-600">
                  2
                </td>
                <td className="border-b border-r border-slate-200 px-3 py-2.5">รหัส</td>
                <td className="border-b border-r border-slate-200 px-3 py-2.5">ชื่อโครงงาน</td>
                <td className="border-b border-r border-slate-200 px-3 py-2.5 text-right">
                  งบประมาณ
                </td>
                <td className="border-b border-r border-slate-200 px-3 py-2.5 text-center">
                  คะแนน (เต็ม 100)
                </td>
              </tr>

              {/* Rows 3-7: Data */}
              {PROJECT_ROWS.map((item) => {
                const isFail = item.score < 50;
                const scoreCellStyle = !isConditionalOn
                  ? 'text-slate-800'
                  : isFail
                  ? 'bg-rose-100 text-rose-800 font-bold'
                  : 'bg-[#E6F4EA] text-[#137333] font-bold';

                return (
                  <tr key={item.row} className="hover:bg-slate-50/60">
                    <td className="border-b border-r border-slate-300 bg-[#F8F9FA] py-2.5 text-center text-xs font-bold text-slate-600">
                      {item.row}
                    </td>
                    <td className="border-b border-r border-slate-200 px-3 py-2.5 font-mono text-xs font-semibold text-slate-600">
                      {item.code}
                    </td>
                    <td className="border-b border-r border-slate-200 px-3 py-2.5 font-medium text-slate-800">
                      {item.title}
                    </td>
                    <td
                      className={`border-b border-r border-slate-200 px-3 py-2.5 font-mono transition-all ${
                        isCurrency
                          ? 'text-right font-semibold text-[#137333]'
                          : 'text-left text-slate-700'
                      }`}
                    >
                      {formatBudget(item.budget)}
                    </td>
                    <td
                      className={`border-b border-r border-slate-200 px-3 py-2.5 text-center font-mono transition-colors ${scoreCellStyle}`}
                    >
                      {item.score}
                      {isConditionalOn && (
                        <span className="ml-1.5 text-[11px] font-sans">
                          {isFail ? '(ซ่อม)' : '(ผ่าน)'}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Bottom Sheet Tabs */}
        <div className="flex items-center justify-between border-t border-slate-200 bg-[#F9FBFD] px-4 py-2 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full text-slate-500">
              <Plus className="h-3.5 w-3.5" />
            </span>
            <span className="rounded-t-md border-b-2 border-[#188038] bg-[#E6F4EA] px-3 py-1 font-bold text-[#188038]">
              คะแนนโครงงาน
            </span>
          </div>
          <span className="hidden items-center gap-1 text-[11px] text-slate-500 sm:inline-flex">
            <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
            สังเกตว่าเมื่อใช้ Format &gt; Currency ตัวเลขจะชิดขวาและจัดหลักพันให้อัตโนมัติ
          </span>
        </div>
      </section>

      {/* Takeaway Tip */}
      <aside className="flex items-start gap-3 rounded-2xl border border-[#CEEAD6] bg-[#E6F4EA]/50 p-4 text-sm text-slate-700">
        <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-[#188038]" />
        <div>
          <span className="font-bold text-[#137333]">เคล็ดลับสายบัญชี ปวช.: </span>
          ถ้าพิมพ์ว่า <code className="rounded bg-white px-1 py-0.5 font-mono text-xs">1200 บาท</code> ลงในช่องตรงๆ
          สูตร <code className="rounded bg-white px-1 py-0.5 font-mono text-xs">=SUM()</code> จะมองว่าเป็นข้อความและบวกเลขไม่ได้
          จึงต้องพิมพ์เฉพาะตัวเลข <code className="rounded bg-white px-1 py-0.5 font-mono text-xs">1200</code> แล้วใส่สกุลเงินผ่านเมนู{' '}
          <code className="rounded bg-white px-1 py-0.5 font-mono text-xs">Format &gt; Number &gt; Currency</code> เสมอ!
        </div>
      </aside>
    </div>
  );
}
