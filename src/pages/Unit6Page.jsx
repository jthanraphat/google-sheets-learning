import { useState, useRef, useEffect } from 'react';
import {
  FileSpreadsheet,
  Cloud,
  GitBranch,
  Hash,
  Search,
  Check,
  BookOpen,
  Plus,
  Lightbulb,
} from 'lucide-react';
import MissionChecklist from '../components/MissionChecklist';

const EXAM_ROWS = [
  { row: 2, id: '6701', name: 'นายกิตติพงศ์ วัฒนากูล', score: 78 },
  { row: 3, id: '6702', name: 'นางสาวพิมพ์ชนก สุขสวัสดิ์', score: 45 },
  { row: 4, id: '6703', name: 'นายธนกฤต แสงทองคำ', score: 62 },
  { row: 5, id: '6704', name: 'นางสาวณัฐธิดา ใจดี', score: 88 },
  { row: 6, id: '6705', name: 'นายวรภพ รุ่งเรือง', score: 54 },
];

const PRODUCT_CATALOG = [
  { row: 10, code: 'P001', name: 'เมาส์ไร้สาย', price: 250 },
  { row: 11, code: 'P002', name: 'คีย์บอร์ด USB', price: 390 },
  { row: 12, code: 'P003', name: 'แฟลชไดรฟ์ 64GB', price: 180 },
  { row: 13, code: 'P004', name: 'แผ่นรองเมาส์', price: 95 },
];

export default function Unit6Page({
  unitProgress,
  allDone,
  onCompleteMission,
  onResetProgress,
  onNavigate,
}) {
  const [ifApplied, setIfApplied] = useState(false);
  const [countIfApplied, setCountIfApplied] = useState(false);
  const [vlookupApplied, setVlookupApplied] = useState(false);
  const [lookupCode, setLookupCode] = useState('P002');
  const [activeFormulaText, setActiveFormulaText] = useState(
    'เลือกกดปุ่มฟังก์ชันด้านบนเพื่อดูสูตรจริงในแถบ fx'
  );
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

  const passCount = EXAM_ROWS.filter((s) => s.score >= 50).length; // 4
  const matchedProduct =
    PRODUCT_CATALOG.find((p) => p.code === lookupCode) || PRODUCT_CATALOG[0];

  const handleApplyIF = () => {
    setIfApplied(true);
    setActiveFormulaText('=IF(C2>=50, "ผ่าน", "ไม่ผ่าน")');
    if (!unitProgress.ifFormula) {
      onCompleteMission('unit6', 'ifFormula');
      showToast('สำเร็จข้อ 1! ใช้สูตร =IF ตัดสินผลสอบ "ผ่าน / ไม่ผ่าน" อัตโนมัติแล้ว');
    }
  };

  const handleApplyCountIF = () => {
    if (!ifApplied) {
      setIfApplied(true);
      if (!unitProgress.ifFormula) {
        onCompleteMission('unit6', 'ifFormula');
      }
    }
    setCountIfApplied(true);
    setActiveFormulaText('=COUNTIF(D2:D6, "ผ่าน")');
    if (!unitProgress.countIfFormula) {
      onCompleteMission('unit6', 'countIfFormula');
      showToast(`สำเร็จข้อ 2! สูตร =COUNTIF นับจำนวนผู้สอบผ่านได้ ${passCount} คน`);
    }
  };

  const handleApplyVlookup = () => {
    setVlookupApplied(true);
    setActiveFormulaText('=VLOOKUP(E10, A10:C13, 3, FALSE)');
    if (!unitProgress.vlookupFormula) {
      onCompleteMission('unit6', 'vlookupFormula');
      showToast(
        `สำเร็จข้อ 3! สูตร =VLOOKUP ดึงราคาของ ${matchedProduct.code} (${matchedProduct.name}) = ${matchedProduct.price} บาท`
      );
    }
  };

  const handleResetSandbox = () => {
    setIfApplied(false);
    setCountIfApplied(false);
    setVlookupApplied(false);
    setLookupCode('P002');
    setActiveFormulaText('เลือกกดปุ่มฟังก์ชันด้านบนเพื่อดูสูตรจริงในแถบ fx');
    onResetProgress('unit6');
    showToast('รีเซ็ตสนามฝึกหน่วยที่ 6 เรียบร้อย');
  };

  const missions = [
    {
      id: 'ifFormula',
      title: 'ตัดสินผลสอบด้วย =IF',
      hint: 'กดปุ่ม "ใส่สูตร =IF (ผ่าน/ไม่ผ่าน)" เพื่อตรวจสอบคะแนนตั้งแต่ 50 ขึ้นไปอัตโนมัติ',
      done: unitProgress.ifFormula,
    },
    {
      id: 'countIfFormula',
      title: 'นับจำนวนคนผ่านด้วย =COUNTIF',
      hint: 'กดปุ่ม "ใส่สูตร =COUNTIF" เพื่อนับว่ามีนักเรียนที่สอบได้คำว่า "ผ่าน" กี่คน',
      done: unitProgress.countIfFormula,
    },
    {
      id: 'vlookupFormula',
      title: 'ค้นหาราคาสินค้าด้วย =VLOOKUP',
      hint: 'กดปุ่ม "ใส่สูตร =VLOOKUP" แล้วลองเปลี่ยนรหัสสินค้าดูราคากระโดดตามอัตโนมัติ!',
      done: unitProgress.vlookupFormula,
    },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Unit Header */}
      <header className="rounded-3xl border border-[#CEEAD6] bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#188038]">
          <span className="rounded-full bg-[#E6F4EA] px-3 py-1">หน่วยที่ 6</span>
          <span className="text-slate-400">•</span>
          <span>IF, COUNTIF &amp; VLOOKUP</span>
        </div>
        <h1 className="mt-2.5 text-2xl font-bold text-slate-900 sm:text-3xl">
          ฟังก์ชันเงื่อนไขและค้นหาข้อมูล (IF, COUNTIF &amp; VLOOKUP)
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          3 ฟังก์ชันระดับโปรที่ออกสอบและใช้ทำงานออฟฟิศจริงบ่อยที่สุด! ช่วยให้ตารางของเรา
          <strong>คิดตัดสินใจเองได้ (IF)</strong>, <strong>นับเฉพาะสิ่งที่ตรงเงื่อนไข (COUNTIF)</strong>{' '}
          และ <strong>ดึงข้อมูลจากตารางคลังสินค้ามาใส่ให้อัตโนมัติ (VLOOKUP)</strong>
        </p>

        {/* Concept Cards */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#188038]">
              <GitBranch className="h-4 w-4" />
              =IF(เงื่อนไข, จริง, เท็จ)
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              เช่น <code className="rounded bg-white px-1 py-0.5 font-mono">=IF(C2&gt;=50,&quot;ผ่าน&quot;,&quot;ไม่ผ่าน&quot;)</code>{' '}
              ถ้าคะแนนถึง 50 แสดง &ldquo;ผ่าน&rdquo; ไม่ถึงแสดง &ldquo;ไม่ผ่าน&rdquo;
            </p>
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#188038]">
              <Hash className="h-4 w-4" />
              =COUNTIF(ช่วง, เงื่อนไข)
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              นับจำนวนเซลล์ที่ตรงเงื่อนไข เช่น{' '}
              <code className="rounded bg-white px-1 py-0.5 font-mono">=COUNTIF(D2:D6,&quot;ผ่าน&quot;)</code>
            </p>
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#188038]">
              <Search className="h-4 w-4" />
              =VLOOKUP(ค่าที่หา, ตาราง, คอลัมน์, FALSE)
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              นำรหัสสินค้าไปค้นในคอลัมน์แรกของตาราง แล้วดึงข้อมูลจากคอลัมน์ที่ระบุ (เช่น คอลัมน์ 3 = ราคา)
            </p>
          </div>
        </div>
      </header>

      {/* Mission Checklist */}
      <MissionChecklist
        unitTitle="หน่วยที่ 6"
        missions={missions}
        allDone={allDone}
        onResetSandbox={handleResetSandbox}
        nextActionLabel="ไปต่อหน่วยที่ 7 (หน่วยสุดท้าย)"
        onNextAction={() => onNavigate('unit7')}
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
        {/* Top Bar */}
        <div className="border-b border-slate-200 bg-[#F9FBFD] px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#188038] text-white">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-900">
                  แบบฝึกฟังก์ชัน_IF_COUNTIF_VLOOKUP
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
                <span className="rounded bg-[#E6F4EA] px-1.5 font-bold text-[#188038]">
                  Insert &gt; Function &gt; Logical / Lookup
                </span>
              </div>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="mt-3 flex flex-wrap items-center gap-2.5 rounded-xl border border-slate-200 bg-[#EDF2FA] p-2.5">
            <button
              type="button"
              data-testid="unit6-if-btn"
              onClick={handleApplyIF}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold shadow-xs transition-all active:scale-[0.98] sm:text-sm ${
                ifApplied
                  ? 'border border-[#188038] bg-[#E6F4EA] text-[#137333]'
                  : 'bg-[#188038] text-white hover:bg-[#137333]'
              }`}
            >
              <GitBranch className="h-4 w-4" />
              ใส่สูตร =IF (ผ่าน/ไม่ผ่าน)
            </button>

            <button
              type="button"
              data-testid="unit6-countif-btn"
              onClick={handleApplyCountIF}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold shadow-xs transition-all active:scale-[0.98] sm:text-sm ${
                countIfApplied
                  ? 'border border-[#188038] bg-[#E6F4EA] text-[#137333]'
                  : 'border border-slate-300 bg-white text-slate-800 hover:border-[#188038] hover:bg-[#E6F4EA]/60'
              }`}
            >
              <Hash className="h-4 w-4 text-[#188038]" />
              ใส่สูตร =COUNTIF (นับคนผ่าน)
            </button>

            <button
              type="button"
              data-testid="unit6-vlookup-btn"
              onClick={handleApplyVlookup}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold shadow-xs transition-all active:scale-[0.98] sm:text-sm ${
                vlookupApplied
                  ? 'border border-[#188038] bg-[#E6F4EA] text-[#137333]'
                  : 'border border-slate-300 bg-white text-slate-800 hover:border-[#188038] hover:bg-[#E6F4EA]/60'
              }`}
            >
              <Search className="h-4 w-4 text-[#188038]" />
              ใส่สูตร =VLOOKUP (ดึงราคาสินค้า)
            </button>
          </div>
        </div>

        {/* Formula Bar Display */}
        <div className="flex items-center gap-2 border-b border-slate-200 bg-white px-4 py-2 text-xs">
          <span className="font-serif text-base font-bold italic text-[#188038]">fx</span>
          <code
            data-testid="unit6-formula-preview"
            className="truncate rounded bg-slate-50 px-2.5 py-1 font-mono text-xs font-semibold text-slate-800"
          >
            {activeFormulaText}
          </code>
        </div>

        {/* Part 1: Exam Grading Table (IF + COUNTIF) */}
        <div className="border-b border-slate-200 p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900">
              ตารางที่ 1: ผลสอบปฏิบัติ (ฝึกสูตร IF และ COUNTIF)
            </h3>
            <span className="text-xs text-slate-500">เกณฑ์ผ่าน: คะแนน ≥ 50</span>
          </div>

          <div className="overflow-x-auto sheet-scroll rounded-xl border border-slate-200">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#F8F9FA] text-xs font-bold text-slate-600 select-none">
                  <th className="w-12 border-b border-r border-slate-300 bg-[#F1F3F4] py-1.5 text-center" />
                  <th className="w-24 border-b border-r border-slate-300 py-1.5 text-center">A</th>
                  <th className="border-b border-r border-slate-300 py-1.5 text-center">B</th>
                  <th className="w-28 border-b border-r border-slate-300 py-1.5 text-center">C</th>
                  <th className="w-40 border-b border-r border-slate-300 py-1.5 text-center">D</th>
                </tr>
                <tr className="bg-[#E6F4EA]/50 font-bold text-slate-800">
                  <td className="border-b border-r border-slate-300 bg-[#F8F9FA] py-2 text-center text-xs font-bold text-slate-600">
                    1
                  </td>
                  <td className="border-b border-r border-slate-200 px-3 py-2">รหัส</td>
                  <td className="border-b border-r border-slate-200 px-3 py-2">ชื่อ-นามสกุล</td>
                  <td className="border-b border-r border-slate-200 px-3 py-2 text-center">
                    คะแนน
                  </td>
                  <td className="border-b border-r border-slate-200 px-3 py-2 text-center">
                    ผลการประเมิน (IF)
                  </td>
                </tr>
              </thead>
              <tbody>
                {EXAM_ROWS.map((student) => {
                  const isPass = student.score >= 50;
                  return (
                    <tr key={student.row} className="hover:bg-slate-50/70">
                      <td className="border-b border-r border-slate-300 bg-[#F8F9FA] py-2 text-center text-xs font-bold text-slate-600">
                        {student.row}
                      </td>
                      <td className="border-b border-r border-slate-200 px-3 py-2 font-mono text-xs text-slate-600">
                        {student.id}
                      </td>
                      <td className="border-b border-r border-slate-200 px-3 py-2 font-medium text-slate-800">
                        {student.name}
                      </td>
                      <td className="border-b border-r border-slate-200 px-3 py-2 text-center font-mono font-bold text-slate-800">
                        {student.score}
                      </td>
                      <td className="border-b border-r border-slate-200 px-3 py-2 text-center">
                        {ifApplied ? (
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${
                              isPass
                                ? 'bg-[#E6F4EA] text-[#137333]'
                                : 'bg-rose-100 text-rose-700'
                            }`}
                          >
                            {isPass ? 'ผ่าน' : 'ไม่ผ่าน'}
                          </span>
                        ) : (
                          <span className="text-xs italic text-slate-400">รอใส่สูตร IF</span>
                        )}
                      </td>
                    </tr>
                  );
                })}

                {/* Row 7: COUNTIF Summary */}
                <tr className="bg-slate-50">
                  <td className="border-b border-r border-slate-300 bg-[#F8F9FA] py-2.5 text-center text-xs font-bold text-slate-600">
                    7
                  </td>
                  <td
                    colSpan={3}
                    className="border-b border-r border-slate-200 px-3 py-2.5 text-right font-bold text-slate-800"
                  >
                    จำนวนนักเรียนที่สอบ &ldquo;ผ่าน&rdquo; ทั้งหมด (COUNTIF):
                  </td>
                  <td
                    data-testid="unit6-countif-result"
                    className={`border-b border-r border-slate-200 px-3 py-2.5 text-center font-mono font-bold ${
                      countIfApplied
                        ? 'bg-[#E6F4EA] text-[#137333]'
                        : 'bg-amber-50/70 text-amber-700'
                    }`}
                  >
                    {countIfApplied ? `${passCount} คน` : 'รอใส่สูตร COUNTIF'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Part 2: VLOOKUP Interactive Table */}
        <div className="bg-slate-50/60 p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900">
              ตารางที่ 2: ค้นหาราคาสินค้าอัตโนมัติ (ฝึกสูตร VLOOKUP)
            </h3>
            <span className="font-mono text-xs text-[#188038]">
              =VLOOKUP(รหัสที่หา, A10:C13, 3, FALSE)
            </span>
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            {/* Lookup Source Catalog */}
            <div className="min-w-0 overflow-x-auto sheet-scroll rounded-xl border border-slate-200 bg-white lg:col-span-7">
              <table className="w-full min-w-[380px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#F8F9FA] text-xs font-bold text-slate-600">
                    <th className="w-10 border-b border-r border-slate-300 py-1.5 text-center" />
                    <th className="w-24 border-b border-r border-slate-300 py-1.5 text-center">
                      A (คอลัมน์ 1)
                    </th>
                    <th className="border-b border-r border-slate-300 py-1.5 text-center">
                      B (คอลัมน์ 2)
                    </th>
                    <th className="w-28 border-b border-r border-slate-300 py-1.5 text-center">
                      C (คอลัมน์ 3)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {PRODUCT_CATALOG.map((item) => {
                    const isMatched = vlookupApplied && item.code === lookupCode;
                    return (
                      <tr
                        key={item.code}
                        className={
                          isMatched
                            ? 'bg-[#E6F4EA] font-bold text-[#137333]'
                            : 'hover:bg-slate-50'
                        }
                      >
                        <td className="border-b border-r border-slate-300 bg-[#F8F9FA] py-2 text-center text-xs font-bold text-slate-600">
                          {item.row}
                        </td>
                        <td className="border-b border-r border-slate-200 px-3 py-2 font-mono">
                          {item.code}
                        </td>
                        <td className="border-b border-r border-slate-200 px-3 py-2">
                          {item.name}
                        </td>
                        <td className="border-b border-r border-slate-200 px-3 py-2 text-right font-mono">
                          {item.price} ฿
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Interactive VLOOKUP Tester Box */}
            <div className="min-w-0 rounded-xl border border-[#CEEAD6] bg-white p-4 shadow-2xs lg:col-span-5">
              <div className="text-xs font-bold text-[#188038]">
                ช่องทดลองค้นหาด้วย VLOOKUP
              </div>
              <div className="mt-3 space-y-3">
                <div>
                  <label
                    htmlFor="unit6-lookup-select"
                    className="block text-xs font-semibold text-slate-600"
                  >
                    เซลล์ E10 — เลือกรหัสสินค้าที่ต้องการค้นหา:
                  </label>
                  <select
                    id="unit6-lookup-select"
                    data-testid="unit6-lookup-select"
                    value={lookupCode}
                    onChange={(e) => setLookupCode(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-800 focus:border-[#188038] focus:bg-white focus:outline-none"
                  >
                    {PRODUCT_CATALOG.map((p) => (
                      <option key={p.code} value={p.code}>
                        {p.code} — {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="text-[11px] font-semibold text-slate-500">
                    ผลลัพธ์ราคาจากคอลัมน์ที่ 3 (F10):
                  </div>
                  <div
                    data-testid="unit6-vlookup-result"
                    className={`mt-1 font-mono text-lg font-extrabold ${
                      vlookupApplied ? 'text-[#188038]' : 'text-amber-600'
                    }`}
                  >
                    {vlookupApplied
                      ? `${matchedProduct.price.toLocaleString('th-TH')} ฿ (${matchedProduct.name})`
                      : 'กดปุ่ม "ใส่สูตร =VLOOKUP" ด้านบน'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Sheet Tabs */}
        <div className="flex items-center justify-between border-t border-slate-200 bg-[#F9FBFD] px-4 py-2 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full text-slate-500">
              <Plus className="h-3.5 w-3.5" />
            </span>
            <span className="rounded-t-md border-b-2 border-[#188038] bg-[#E6F4EA] px-3 py-1 font-bold text-[#188038]">
              ฝึกสูตรขั้นสูง
            </span>
          </div>
          <span className="hidden items-center gap-1 text-[11px] text-slate-500 sm:inline-flex">
            <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
            คำว่า FALSE ท้ายสูตร VLOOKUP แปลว่า &ldquo;ต้องตรงรหัสเป๊ะๆ เท่านั้น&rdquo;
          </span>
        </div>
      </section>

      {/* Takeaway Tip */}
      <aside className="flex items-start gap-3 rounded-2xl border border-[#CEEAD6] bg-[#E6F4EA]/50 p-4 text-sm text-slate-700">
        <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-[#188038]" />
        <div>
          <span className="font-bold text-[#137333]">จำง่ายๆ เรื่องเครื่องหมายคำพูด (&quot; &quot;): </span>
          ในสูตร <code className="rounded bg-white px-1 py-0.5 font-mono text-xs">IF</code> และ{' '}
          <code className="rounded bg-white px-1 py-0.5 font-mono text-xs">COUNTIF</code>{' '}
          ถ้าค่าที่ใส่เป็น<strong>ข้อความภาษาไทยหรืออังกฤษ</strong> ต้องครอบด้วยเครื่องหมายคำพูด{' '}
          <code className="rounded bg-white px-1 py-0.5 font-mono text-xs">&quot;ผ่าน&quot;</code> เสมอ
          ส่วน<strong>ตัวเลข</strong>ไม่ต้องครอบครับ!
        </div>
      </aside>
    </div>
  );
}
