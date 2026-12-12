import { useState, useRef, useEffect } from 'react';
import {
  FileSpreadsheet,
  Cloud,
  Calculator,
  Sigma,
  TrendingUp,
  Check,
  BookOpen,
  Plus,
  Lightbulb,
  CornerDownLeft,
} from 'lucide-react';
import MissionChecklist from '../components/MissionChecklist';

const SALES_DATA = [
  { row: 2, day: 'จันทร์', bestSeller: 'ชาเขียวเย็น', sales: 950 },
  { row: 3, day: 'อังคาร', bestSeller: 'ชาไทยเย็น', sales: 1100 },
  { row: 4, day: 'พุธ', bestSeller: 'โกโก้ปั่น', sales: 850 },
  { row: 5, day: 'พฤหัสบดี', bestSeller: 'นมชมพูเย็น', sales: 1050 },
  { row: 6, day: 'ศุกร์', bestSeller: 'ชานมไข่มุก', sales: 1500 },
];

const SALES_VALUES = SALES_DATA.map((d) => d.sales);
const TOTAL_SALES = SALES_VALUES.reduce((acc, v) => acc + v, 0); // 5450
const AVG_SALES = TOTAL_SALES / SALES_VALUES.length; // 1090
const MAX_SALES = Math.max(...SALES_VALUES); // 1500

function normalizeFormula(raw) {
  return raw.replace(/\s+/g, '').toUpperCase();
}

export default function Unit3Page({
  unitProgress,
  allDone,
  onCompleteMission,
  onResetProgress,
  onNavigate,
}) {
  const [selectedCell, setSelectedCell] = useState('C7');
  const [formulas, setFormulas] = useState({
    C7: '',
    C8: '',
    C9: '',
  });
  const [formulaInput, setFormulaInput] = useState('');
  const [errorHint, setErrorHint] = useState('');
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

  const handleSelectCell = (cellRef) => {
    setSelectedCell(cellRef);
    setFormulaInput(formulas[cellRef] || '');
    setErrorHint('');
  };

  const applyFormulaToCell = (cellRef, rawFormula) => {
    const normalized = normalizeFormula(rawFormula);
    setSelectedCell(cellRef);
    setErrorHint('');

    if (cellRef === 'C7') {
      if (normalized === '=SUM(C2:C6)') {
        const clean = '=SUM(C2:C6)';
        setFormulas((prev) => ({ ...prev, C7: clean }));
        setFormulaInput(clean);
        if (!unitProgress.sumFormula) {
          onCompleteMission('unit3', 'sumFormula');
          showToast(`สำเร็จข้อ 1! ยอดขายรวมทั้งหมดเท่ากับ ${TOTAL_SALES.toLocaleString('th-TH')} บาท`);
        }
        return;
      }
      setErrorHint('ลองพิมพ์สูตร =SUM(C2:C6) ให้ถูกต้อง (ต้องขึ้นต้นด้วยเครื่องหมาย =)');
      return;
    }

    if (cellRef === 'C8') {
      if (normalized === '=AVERAGE(C2:C6)') {
        const clean = '=AVERAGE(C2:C6)';
        setFormulas((prev) => ({ ...prev, C8: clean }));
        setFormulaInput(clean);
        if (!unitProgress.averageFormula) {
          onCompleteMission('unit3', 'averageFormula');
          showToast(`สำเร็จข้อ 2! ยอดขายเฉลี่ยต่อวันเท่ากับ ${AVG_SALES.toLocaleString('th-TH')} บาท`);
        }
        return;
      }
      setErrorHint('ลองพิมพ์สูตร =AVERAGE(C2:C6) ให้ถูกต้อง (ใช้ช่วงข้อมูล C2:C6)');
      return;
    }

    if (cellRef === 'C9') {
      if (normalized === '=MAX(C2:C6)') {
        const clean = '=MAX(C2:C6)';
        setFormulas((prev) => ({ ...prev, C9: clean }));
        setFormulaInput(clean);
        if (!unitProgress.maxFormula) {
          onCompleteMission('unit3', 'maxFormula');
          showToast(`สำเร็จข้อ 3! ยอดขายสูงสุดในสัปดาห์คือ ${MAX_SALES.toLocaleString('th-TH')} บาท`);
        }
        return;
      }
      setErrorHint('ลองพิมพ์สูตร =MAX(C2:C6) เพื่อหาค่ายอดขายที่มากที่สุดในช่วง C2:C6');
    }
  };

  const handleSubmitFormulaBar = (e) => {
    e.preventDefault();
    applyFormulaToCell(selectedCell, formulaInput);
  };

  const handleResetSandbox = () => {
    setFormulas({ C7: '', C8: '', C9: '' });
    setSelectedCell('C7');
    setFormulaInput('');
    setErrorHint('');
    onResetProgress('unit3');
    showToast('รีเซ็ตตารางฝึกปฏิบัติหน่วยที่ 3 เรียบร้อย');
  };

  const isRangeHighlighted = ['C7', 'C8', 'C9'].includes(selectedCell);

  const missions = [
    {
      id: 'sumFormula',
      title: 'หาผลรวมด้วย =SUM(C2:C6)',
      hint: 'เลือกช่อง C7 แล้วพิมพ์ =SUM(C2:C6) ใน Formula Bar หรือกดปุ่ม fx =SUM ด้านล่าง',
      done: unitProgress.sumFormula,
    },
    {
      id: 'averageFormula',
      title: 'หาค่าเฉลี่ยด้วย =AVERAGE(C2:C6)',
      hint: 'เลือกช่อง C8 แล้วพิมพ์ =AVERAGE(C2:C6) หรือกดปุ่ม fx =AVERAGE เพื่อหาค่าเฉลี่ยต่อวัน',
      done: unitProgress.averageFormula,
    },
    {
      id: 'maxFormula',
      title: 'หายอดสูงสุดด้วย =MAX(C2:C6)',
      hint: 'เลือกช่อง C9 แล้วพิมพ์ =MAX(C2:C6) หรือกดปุ่ม fx =MAX เพื่อหาวันที่ขายดีที่สุด',
      done: unitProgress.maxFormula,
    },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Unit Header */}
      <header className="rounded-3xl border border-[#CEEAD6] bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#188038]">
          <span className="rounded-full bg-[#E6F4EA] px-3 py-1">หน่วยที่ 3</span>
          <span className="text-slate-400">•</span>
          <span>Basic Formulas (SUM, AVERAGE, MAX)</span>
        </div>
        <h1 className="mt-2.5 text-2xl font-bold text-slate-900 sm:text-3xl">
          การคำนวณและสูตรพื้นฐาน (Basic Formulas)
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          จุดเด่นที่สุดของ Google Sheets คือการคำนวณตัวเลขอัตโนมัติโดยไม่ต้องกดเครื่องคิดเลขเอง
          กฎเหล็กข้อเดียวที่ต้องจำคือ <strong>ทุกสูตรต้องขึ้นต้นด้วยเครื่องหมายเท่ากับ (=) เสมอ!</strong>{' '}
          ตามด้วยชื่อฟังก์ชันและช่วงข้อมูล เช่น <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">C2:C6</code>
        </p>

        {/* Quick Concept Cards */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#188038]">
              <Sigma className="h-4 w-4" />
              =SUM(ช่วงข้อมูล)
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              ใช้หา<strong>ผลรวม</strong>ทั้งหมด เช่น{' '}
              <code className="rounded bg-white px-1 py-0.5 font-mono">=SUM(C2:C6)</code> คือบวกตั้งแต่ C2 ถึง C6
            </p>
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#188038]">
              <Calculator className="h-4 w-4" />
              =AVERAGE(ช่วงข้อมูล)
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              ใช้หา<strong>ค่าเฉลี่ย</strong>ของตัวเลขทั้งหมด เหมาะสำหรับดูยอดขายเฉลี่ยต่อวันหรือเกรดเฉลี่ย
            </p>
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#188038]">
              <TrendingUp className="h-4 w-4" />
              =MAX(ช่วงข้อมูล)
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              ใช้หา<strong>ค่าสูงสุด</strong>ในกลุ่มข้อมูล (และถ้าอยากหาค่าต่ำสุดให้ใช้{' '}
              <code className="rounded bg-white px-1 py-0.5 font-mono">=MIN(...)</code>)
            </p>
          </div>
        </div>
      </header>

      {/* Mission Checklist */}
      <MissionChecklist
        unitTitle="หน่วยที่ 3"
        missions={missions}
        allDone={allDone}
        onResetSandbox={handleResetSandbox}
        nextActionLabel="ไปต่อหน่วยที่ 4"
        onNextAction={() => onNavigate('unit4')}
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
                  สรุปยอดขายร้านน้ำปั่น_ปวช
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
                  Insert &gt; Function
                </span>
                <span>Format</span>
                <span>Data</span>
              </div>
            </div>
          </div>

          {/* Quick Function Toolbar (Insert > Function) */}
          <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-[#EDF2FA] p-2.5">
            <span className="text-xs font-semibold text-slate-600">
              แทรกสูตรด่วน (Insert &gt; Function):
            </span>
            <button
              type="button"
              data-testid="unit3-sum-btn"
              onClick={() => applyFormulaToCell('C7', '=SUM(C2:C6)')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-xs font-bold shadow-xs transition-all active:scale-[0.98] ${
                formulas.C7
                  ? 'border border-[#188038] bg-[#E6F4EA] text-[#137333]'
                  : 'bg-[#188038] text-white hover:bg-[#137333]'
              }`}
            >
              <Sigma className="h-3.5 w-3.5" />
              =SUM(C2:C6)
            </button>
            <button
              type="button"
              data-testid="unit3-avg-btn"
              onClick={() => applyFormulaToCell('C8', '=AVERAGE(C2:C6)')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-xs font-bold shadow-xs transition-all active:scale-[0.98] ${
                formulas.C8
                  ? 'border border-[#188038] bg-[#E6F4EA] text-[#137333]'
                  : 'border border-slate-300 bg-white text-slate-800 hover:border-[#188038] hover:bg-[#E6F4EA]/50'
              }`}
            >
              =AVERAGE(C2:C6)
            </button>
            <button
              type="button"
              data-testid="unit3-max-btn"
              onClick={() => applyFormulaToCell('C9', '=MAX(C2:C6)')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-xs font-bold shadow-xs transition-all active:scale-[0.98] ${
                formulas.C9
                  ? 'border border-[#188038] bg-[#E6F4EA] text-[#137333]'
                  : 'border border-slate-300 bg-white text-slate-800 hover:border-[#188038] hover:bg-[#E6F4EA]/50'
              }`}
            >
              =MAX(C2:C6)
            </button>
          </div>
        </div>

        {/* Interactive Formula Bar (Type or inspect formulas) */}
        <form
          onSubmit={handleSubmitFormulaBar}
          className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-white px-4 py-2 text-xs"
        >
          <span className="w-12 rounded border border-slate-300 bg-slate-50 py-1 text-center font-mono font-bold text-slate-800">
            {selectedCell}
          </span>
          <span className="font-serif text-base font-bold italic text-[#188038]">fx</span>
          <input
            type="text"
            data-testid="unit3-formula-input"
            aria-label="ช่องพิมพ์สูตร Formula Bar"
            value={formulaInput}
            onChange={(e) => {
              setFormulaInput(e.target.value);
              setErrorHint('');
            }}
            placeholder={
              selectedCell === 'C7'
                ? 'พิมพ์สูตร =SUM(C2:C6) แล้วกด Enter'
                : selectedCell === 'C8'
                ? 'พิมพ์สูตร =AVERAGE(C2:C6) แล้วกด Enter'
                : 'พิมพ์สูตร =MAX(C2:C6) แล้วกด Enter'
            }
            className="min-w-[180px] flex-1 rounded-lg border border-slate-300 bg-slate-50/50 px-3 py-1.5 font-mono text-sm text-slate-900 focus:border-[#188038] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#188038]/20"
          />
          <button
            type="submit"
            data-testid="unit3-formula-submit"
            className="inline-flex items-center gap-1 rounded-lg bg-[#188038] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#137333]"
          >
            <CornerDownLeft className="h-3.5 w-3.5" />
            คำนวณสูตร
          </button>
        </form>

        {errorHint && (
          <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-xs font-medium text-amber-800">
            ⚠️ {errorHint}
          </div>
        )}

        {/* Spreadsheet Grid */}
        <div className="overflow-x-auto sheet-scroll bg-white">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#F8F9FA] text-xs font-bold text-slate-600 select-none">
                <th className="w-12 border-b border-r border-slate-300 bg-[#F1F3F4] py-2 text-center" />
                <th className="w-32 border-b border-r border-slate-300 py-2 text-center">A</th>
                <th className="border-b border-r border-slate-300 py-2 text-center">B</th>
                <th className="w-48 border-b border-r border-slate-300 py-2 text-center">C</th>
              </tr>
              <tr className="bg-[#E6F4EA]/50 font-bold text-slate-800">
                <td className="border-b border-r border-slate-300 bg-[#F8F9FA] py-2.5 text-center text-xs font-bold text-slate-600">
                  1
                </td>
                <td className="border-b border-r border-slate-200 px-3 py-2.5">วัน</td>
                <td className="border-b border-r border-slate-200 px-3 py-2.5">เมนูขายดีประจำวัน</td>
                <td className="border-b border-r border-slate-200 px-3 py-2.5 text-right">
                  ยอดขาย (บาท)
                </td>
              </tr>
            </thead>
            <tbody>
              {SALES_DATA.map((item) => (
                <tr key={item.row} className="hover:bg-slate-50/70">
                  <td className="border-b border-r border-slate-300 bg-[#F8F9FA] py-2.5 text-center text-xs font-bold text-slate-600">
                    {item.row}
                  </td>
                  <td className="border-b border-r border-slate-200 px-3 py-2.5 text-slate-700">
                    {item.day}
                  </td>
                  <td className="border-b border-r border-slate-200 px-3 py-2.5 text-slate-700">
                    {item.bestSeller}
                  </td>
                  <td
                    className={`border-b border-r px-3 py-2.5 text-right font-mono font-semibold text-slate-800 ${
                      isRangeHighlighted
                        ? 'border-x-2 border-dashed border-x-amber-500 bg-amber-50/40'
                        : 'border-slate-200'
                    }`}
                  >
                    {item.sales.toLocaleString('th-TH')}
                  </td>
                </tr>
              ))}

              {/* Row 7: SUM */}
              <tr className="bg-slate-50/80">
                <td className="border-b border-r border-slate-300 bg-[#F8F9FA] py-3 text-center text-xs font-bold text-slate-600">
                  7
                </td>
                <td
                  colSpan={2}
                  className="border-b border-r border-slate-200 px-3 py-3 text-right font-bold text-slate-800"
                >
                  รวมยอดขายทั้งหมด (ใช้ =SUM)
                </td>
                <td
                  data-testid="unit3-cell-C7"
                  onClick={() => handleSelectCell('C7')}
                  className={`cursor-pointer border-b border-r px-3 py-3 text-right font-mono font-bold transition-all ${
                    selectedCell === 'C7'
                      ? 'border-2 border-[#1A73E8] bg-blue-50/50 text-[#137333]'
                      : formulas.C7
                      ? 'border-slate-200 bg-[#E6F4EA]/70 text-[#137333]'
                      : 'border-slate-200 bg-amber-50/60 text-amber-700 hover:bg-amber-100/60'
                  }`}
                >
                  {formulas.C7 ? `${TOTAL_SALES.toLocaleString('th-TH')} ฿` : 'คลิกใส่สูตร C7'}
                </td>
              </tr>

              {/* Row 8: AVERAGE */}
              <tr className="bg-slate-50/80">
                <td className="border-b border-r border-slate-300 bg-[#F8F9FA] py-3 text-center text-xs font-bold text-slate-600">
                  8
                </td>
                <td
                  colSpan={2}
                  className="border-b border-r border-slate-200 px-3 py-3 text-right font-bold text-slate-800"
                >
                  ยอดขายเฉลี่ยต่อวัน (ใช้ =AVERAGE)
                </td>
                <td
                  data-testid="unit3-cell-C8"
                  onClick={() => handleSelectCell('C8')}
                  className={`cursor-pointer border-b border-r px-3 py-3 text-right font-mono font-bold transition-all ${
                    selectedCell === 'C8'
                      ? 'border-2 border-[#1A73E8] bg-blue-50/50 text-[#137333]'
                      : formulas.C8
                      ? 'border-slate-200 bg-[#E6F4EA]/70 text-[#137333]'
                      : 'border-slate-200 bg-amber-50/60 text-amber-700 hover:bg-amber-100/60'
                  }`}
                >
                  {formulas.C8 ? `${AVG_SALES.toLocaleString('th-TH')} ฿` : 'คลิกใส่สูตร C8'}
                </td>
              </tr>

              {/* Row 9: MAX */}
              <tr className="bg-slate-50/80">
                <td className="border-b border-r border-slate-300 bg-[#F8F9FA] py-3 text-center text-xs font-bold text-slate-600">
                  9
                </td>
                <td
                  colSpan={2}
                  className="border-b border-r border-slate-200 px-3 py-3 text-right font-bold text-slate-800"
                >
                  ยอดขายสูงสุดในสัปดาห์ (ใช้ =MAX)
                </td>
                <td
                  data-testid="unit3-cell-C9"
                  onClick={() => handleSelectCell('C9')}
                  className={`cursor-pointer border-b border-r px-3 py-3 text-right font-mono font-bold transition-all ${
                    selectedCell === 'C9'
                      ? 'border-2 border-[#1A73E8] bg-blue-50/50 text-[#137333]'
                      : formulas.C9
                      ? 'border-slate-200 bg-[#E6F4EA]/70 text-[#137333]'
                      : 'border-slate-200 bg-amber-50/60 text-amber-700 hover:bg-amber-100/60'
                  }`}
                >
                  {formulas.C9 ? `${MAX_SALES.toLocaleString('th-TH')} ฿` : 'คลิกใส่สูตร C9'}
                </td>
              </tr>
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
              ยอดขายสัปดาห์ที่ 1
            </span>
          </div>
          <span className="hidden items-center gap-1 text-[11px] text-slate-500 sm:inline-flex">
            <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
            สังเกตกรอบสีส้มรอบ C2:C6 คือช่วงข้อมูล (Range) ที่สูตรกำลังคำนวณอยู่
          </span>
        </div>
      </section>

      {/* Takeaway Tip */}
      <aside className="flex items-start gap-3 rounded-2xl border border-[#CEEAD6] bg-[#E6F4EA]/50 p-4 text-sm text-slate-700">
        <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-[#188038]" />
        <div>
          <span className="font-bold text-[#137333]">ข้อดีของการใช้สูตรแทนการบวกเลขเอง: </span>
          ถ้าวันศุกร์เราพิมพ์ยอดขายผิดแล้วแก้ตัวเลขในช่อง <code className="rounded bg-white px-1 py-0.5 font-mono text-xs">C6</code>{' '}
          ค่าในช่อง SUM, AVERAGE และ MAX จะอัปเดตคำตอบใหม่ให้ทันทีโดยที่เราไม่ต้องคำนวณซ้ำ!
        </div>
      </aside>
    </div>
  );
}
