import { useState, useRef, useEffect } from 'react';
import {
  FileSpreadsheet,
  Cloud,
  BarChart3,
  PieChart,
  AlignLeft,
  Type,
  Check,
  BookOpen,
  Plus,
  Lightbulb,
} from 'lucide-react';
import MissionChecklist from '../components/MissionChecklist';

const DRINK_DATA = [
  { row: 2, name: 'ชาเขียวเย็น', cups: 40, sales: 1600, color: '#188038' },
  { row: 3, name: 'ชาไทยเย็น', cups: 30, sales: 1200, color: '#F59E0B' },
  { row: 4, name: 'โกโก้ปั่น', cups: 20, sales: 900, color: '#1A73E8' },
  { row: 5, name: 'นมชมพูเย็น', cups: 10, sales: 300, color: '#EC4899' },
];

const TOTAL_SALES = DRINK_DATA.reduce((sum, d) => sum + d.sales, 0); // 4000
const MAX_SALES = Math.max(...DRINK_DATA.map((d) => d.sales)); // 1600

function PieChartSvg({ data }) {
  const radius = 70;
  const cx = 100;
  const cy = 100;
  const circumference = 2 * Math.PI * radius;

  let accumulatedPercent = 0;

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
      <svg
        viewBox="0 0 200 200"
        className="h-44 w-44 shrink-0"
        role="img"
        aria-label="แผนภูมิวงกลมแสดงสัดส่วนยอดขายเครื่องดื่ม"
      >
        {data.map((item) => {
          const percent = item.sales / TOTAL_SALES;
          const dashLength = percent * circumference;
          const dashOffset = -accumulatedPercent * circumference;
          accumulatedPercent += percent;

          return (
            <circle
              key={item.name}
              cx={cx}
              cy={cy}
              r={radius}
              fill="transparent"
              stroke={item.color}
              strokeWidth="44"
              strokeDasharray={`${dashLength} ${circumference}`}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 100 100)"
            />
          );
        })}
        <circle cx={cx} cy={cy} r="36" fill="#FFFFFF" />
        <text
          x={cx}
          y={cy - 4}
          textAnchor="middle"
          className="fill-slate-400 text-[10px] font-semibold"
        >
          รวมทั้งหมด
        </text>
        <text
          x={cx}
          y={cy + 14}
          textAnchor="middle"
          className="fill-slate-900 text-sm font-bold"
        >
          {TOTAL_SALES.toLocaleString('th-TH')} ฿
        </text>
      </svg>

      <div className="space-y-2 text-xs">
        {data.map((item) => {
          const pct = ((item.sales / TOTAL_SALES) * 100).toFixed(1).replace(/\.0$/, '');
          return (
            <div key={item.name} className="flex items-center gap-2">
              <span
                className="h-3 w-3 shrink-0 rounded-sm"
                style={{ backgroundColor: item.color }}
              />
              <span className="font-semibold text-slate-700">{item.name}</span>
              <span className="font-mono text-slate-500">
                ({pct}% • {item.sales.toLocaleString('th-TH')} ฿)
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Unit5Page({
  unitProgress,
  allDone,
  onCompleteMission,
  onResetProgress,
  onNavigate,
}) {
  const [hasChart, setHasChart] = useState(false);
  const [chartType, setChartType] = useState('column'); // 'column' | 'bar' | 'pie'
  const [chartTitle, setChartTitle] = useState('Chart title');
  const [titleDraft, setTitleDraft] = useState('Chart title');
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

  const handleInsertChart = () => {
    setHasChart(true);
    if (!unitProgress.insertChart) {
      onCompleteMission('unit5', 'insertChart');
      showToast('สำเร็จข้อ 1! แทรกแผนภูมิจากข้อมูลตารางเรียบร้อยแล้ว');
    } else {
      showToast('แสดงแผนภูมิจากช่วงข้อมูล A1:C5 แล้ว');
    }
  };

  const handleChangeChartType = (nextType) => {
    if (!hasChart) {
      setHasChart(true);
      if (!unitProgress.insertChart) {
        onCompleteMission('unit5', 'insertChart');
      }
    }
    setChartType(nextType);
    if (nextType === 'pie' && !unitProgress.switchToPie) {
      onCompleteMission('unit5', 'switchToPie');
      showToast('สำเร็จข้อ 2! เปลี่ยนเป็นแผนภูมิวงกลม (Pie chart) เรียบร้อยแล้ว');
    }
  };

  const handleSaveTitle = (e) => {
    e.preventDefault();
    const cleaned = titleDraft.trim();
    if (!cleaned) return;
    setChartTitle(cleaned);
    if (cleaned.toLowerCase() !== 'chart title' && !unitProgress.editChartTitle) {
      onCompleteMission('unit5', 'editChartTitle');
      showToast('สำเร็จข้อ 3! ตั้งชื่อแผนภูมิเรียบร้อยแล้ว');
    }
  };

  const handleResetSandbox = () => {
    setHasChart(false);
    setChartType('column');
    setChartTitle('Chart title');
    setTitleDraft('Chart title');
    onResetProgress('unit5');
    showToast('รีเซ็ตสนามฝึกหน่วยที่ 5 เรียบร้อย');
  };

  const missions = [
    {
      id: 'insertChart',
      title: 'แทรกแผนภูมิ (Insert > Chart)',
      hint: 'กดปุ่ม "Insert > Chart (สร้างแผนภูมิ)" เพื่อแปลงข้อมูลยอดขายให้เป็นกราฟทันที',
      done: unitProgress.insertChart,
    },
    {
      id: 'switchToPie',
      title: 'เปลี่ยนเป็นแผนภูมิวงกลม (Pie chart)',
      hint: 'ในแผง Chart editor ด้านขวา กดเลือก "Pie chart (วงกลม)" เพื่อดูสัดส่วนเป็นเปอร์เซ็นต์',
      done: unitProgress.switchToPie,
    },
    {
      id: 'editChartTitle',
      title: 'ตั้งชื่อหัวกราฟใหม่ (Chart title)',
      hint: 'เปลี่ยนชื่อกราฟจาก "Chart title" เป็นชื่อใหม่ (เช่น ยอดขายเครื่องดื่มสัปดาห์นี้) แล้วกดบันทึก',
      done: unitProgress.editChartTitle,
    },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Unit Header */}
      <header className="rounded-3xl border border-[#CEEAD6] bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#188038]">
          <span className="rounded-full bg-[#E6F4EA] px-3 py-1">หน่วยที่ 5</span>
          <span className="text-slate-400">•</span>
          <span>Charts &amp; Visualizations</span>
        </div>
        <h1 className="mt-2.5 text-2xl font-bold text-slate-900 sm:text-3xl">
          การสร้างกราฟและแผนภูมิ (Charts &amp; Visualizations)
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          การนำเสนอรายงานด้วยตัวเลขอย่างเดียวอาจทำให้ผู้ฟังมองภาพไม่ออก Google Sheets สามารถเปลี่ยนตารางให้เป็น
          กราฟแท่งหรือแผนภูมิวงกลมได้ในไม่กี่คลิกผ่านเมนู{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">Insert &gt; Chart</code>
        </p>

        {/* Concept Cards */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#188038]">
              <BarChart3 className="h-4 w-4" />
              Column / Bar Chart (กราฟแท่ง)
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              เหมาะสำหรับ<strong>เปรียบเทียบจำนวน</strong>ระหว่างแต่ละรายการ เช่น เมนูไหนขายได้เงินเยอะสุด
            </p>
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#188038]">
              <PieChart className="h-4 w-4" />
              Pie Chart (แผนภูมิวงกลม)
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              เหมาะสำหรับดู<strong>สัดส่วนเป็นเปอร์เซ็นต์ (%)</strong> จากยอดรวมทั้งหมด 100%
            </p>
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#188038]">
              <Type className="h-4 w-4" />
              Chart editor &amp; Title
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              เมื่อสร้างกราฟแล้ว แผง Chart editor ด้านขวาจะให้เปลี่ยนชนิดกราฟและตั้งชื่อหัวกราฟให้สื่อความหมาย
            </p>
          </div>
        </div>
      </header>

      {/* Mission Checklist */}
      <MissionChecklist
        unitTitle="หน่วยที่ 5"
        missions={missions}
        allDone={allDone}
        onResetSandbox={handleResetSandbox}
        nextActionLabel="ไปต่อหน่วยที่ 6"
        onNextAction={() => onNavigate('unit6')}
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
                  รายงานกราฟยอดขายเครื่องดื่ม_ปวช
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
                  Insert &gt; Chart
                </span>
                <span>Format</span>
                <span>Data</span>
              </div>
            </div>
          </div>

          {/* Toolbar */}
          <div className="mt-3 flex flex-wrap items-center gap-2.5 rounded-xl border border-slate-200 bg-[#EDF2FA] p-2.5">
            <button
              type="button"
              data-testid="unit5-insert-chart-btn"
              onClick={handleInsertChart}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold shadow-xs transition-all active:scale-[0.98] sm:text-sm ${
                hasChart
                  ? 'border border-[#188038] bg-[#E6F4EA] text-[#137333]'
                  : 'bg-[#188038] text-white hover:bg-[#137333]'
              }`}
            >
              <BarChart3 className="h-4 w-4" />
              Insert &gt; Chart (สร้างแผนภูมิ)
            </button>

            <span className="text-xs text-slate-600">
              ช่วงข้อมูลที่เลือกไว้:{' '}
              <code className="rounded bg-white px-2 py-0.5 font-mono font-bold text-[#188038]">
                A1:C5
              </code>
            </span>
          </div>
        </div>

        {/* Source Data Table */}
        <div className="overflow-x-auto sheet-scroll border-b border-slate-200 bg-white">
          <table className="w-full min-w-[460px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#F8F9FA] text-xs font-bold text-slate-600 select-none">
                <th className="w-12 border-b border-r border-slate-300 bg-[#F1F3F4] py-1.5 text-center" />
                <th className="border-b border-r border-slate-300 py-1.5 text-center">A</th>
                <th className="w-32 border-b border-r border-slate-300 py-1.5 text-center">B</th>
                <th className="w-36 border-b border-r border-slate-300 py-1.5 text-center">C</th>
              </tr>
              <tr className="bg-[#E6F4EA]/50 font-bold text-slate-800">
                <td className="border-b border-r border-slate-300 bg-[#F8F9FA] py-2 text-center text-xs font-bold text-slate-600">
                  1
                </td>
                <td className="border-b border-r border-slate-200 px-3 py-2">เมนูเครื่องดื่ม</td>
                <td className="border-b border-r border-slate-200 px-3 py-2 text-right">
                  จำนวน (แก้ว)
                </td>
                <td className="border-b border-r border-slate-200 px-3 py-2 text-right">
                  ยอดขาย (บาท)
                </td>
              </tr>
            </thead>
            <tbody>
              {DRINK_DATA.map((item) => (
                <tr key={item.row} className="bg-blue-50/20 hover:bg-blue-50/40">
                  <td className="border-b border-r border-slate-300 bg-[#F8F9FA] py-2 text-center text-xs font-bold text-slate-600">
                    {item.row}
                  </td>
                  <td className="border-b border-r border-slate-200 px-3 py-2 font-medium text-slate-800">
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      {item.name}
                    </span>
                  </td>
                  <td className="border-b border-r border-slate-200 px-3 py-2 text-right font-mono text-slate-700">
                    {item.cups}
                  </td>
                  <td className="border-b border-r border-slate-200 px-3 py-2 text-right font-mono font-semibold text-slate-800">
                    {item.sales.toLocaleString('th-TH')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Live Chart Preview + Google Sheets Chart Editor */}
        <div className="grid gap-5 bg-slate-50/70 p-4 sm:p-5 lg:grid-cols-12">
          {/* Chart Canvas */}
          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
            {!hasChart ? (
              <div className="flex min-h-[250px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/60 p-6 text-center">
                <BarChart3 className="h-10 w-10 text-slate-300" />
                <p className="mt-3 text-sm font-semibold text-slate-700">
                  ยังไม่มีแผนภูมิบนแผ่นงาน
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  กดปุ่ม &ldquo;Insert &gt; Chart (สร้างแผนภูมิ)&rdquo; ด้านบน เพื่อสร้างกราฟจากข้อมูล A1:C5
                </p>
              </div>
            ) : (
              <div data-testid="unit5-chart-canvas" className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <h3
                    data-testid="unit5-chart-heading"
                    className="text-base font-bold text-slate-900"
                  >
                    {chartTitle}
                  </h3>
                  <span className="rounded-full bg-[#E6F4EA] px-2.5 py-0.5 text-[11px] font-bold text-[#188038]">
                    {chartType === 'column'
                      ? 'Column chart'
                      : chartType === 'bar'
                      ? 'Bar chart'
                      : 'Pie chart'}
                  </span>
                </div>

                {/* Column Chart */}
                {chartType === 'column' && (
                  <div className="pt-2">
                    <div className="flex h-48 items-end justify-around gap-3 border-b border-l border-slate-200 px-3 pb-1 pt-6">
                      {DRINK_DATA.map((item) => {
                        const heightPct = Math.round((item.sales / MAX_SALES) * 100);
                        return (
                          <div
                            key={item.name}
                            className="flex h-full flex-1 flex-col items-center justify-end"
                          >
                            <span className="mb-1 font-mono text-[11px] font-bold text-slate-700">
                              {item.sales.toLocaleString('th-TH')}
                            </span>
                            <div
                              className="w-full max-w-[56px] rounded-t-lg transition-all duration-500"
                              style={{
                                height: `${heightPct}%`,
                                backgroundColor: item.color,
                              }}
                            />
                          </div>
                        );
                      })}
                    </div>
                    <div className="mt-2 flex justify-around gap-3 px-3 text-center text-[11px] font-semibold text-slate-600">
                      {DRINK_DATA.map((item) => (
                        <span key={item.name} className="flex-1 truncate">
                          {item.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Horizontal Bar Chart */}
                {chartType === 'bar' && (
                  <div className="space-y-3 py-2">
                    {DRINK_DATA.map((item) => {
                      const widthPct = Math.round((item.sales / MAX_SALES) * 100);
                      return (
                        <div key={item.name} className="space-y-1">
                          <div className="flex justify-between text-xs font-semibold text-slate-700">
                            <span>{item.name}</span>
                            <span className="font-mono">
                              {item.sales.toLocaleString('th-TH')} ฿
                            </span>
                          </div>
                          <div className="h-6 w-full overflow-hidden rounded-lg bg-slate-100">
                            <div
                              className="h-full rounded-lg transition-all duration-500"
                              style={{
                                width: `${widthPct}%`,
                                backgroundColor: item.color,
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Pie Chart */}
                {chartType === 'pie' && <PieChartSvg data={DRINK_DATA} />}
              </div>
            )}
          </div>

          {/* Google Sheets-style Chart Editor Sidebar */}
          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs lg:col-span-5">
            <div className="border-b border-slate-100 pb-2.5 text-sm font-bold text-slate-900">
              Chart editor (แผงปรับแต่งแผนภูมิ)
            </div>

            <div className="mt-4 space-y-4">
              {/* Chart Type Picker */}
              <div>
                <div className="text-xs font-bold text-slate-600">
                  1. เลือกประเภทแผนภูมิ (Setup &gt; Chart type)
                </div>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    disabled={!hasChart}
                    onClick={() => handleChangeChartType('column')}
                    className={`flex flex-col items-center gap-1 rounded-xl border p-2.5 text-xs font-semibold transition-all ${
                      !hasChart
                        ? 'cursor-not-allowed border-slate-200 bg-slate-50 text-slate-400'
                        : chartType === 'column'
                        ? 'border-[#188038] bg-[#E6F4EA] text-[#137333]'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <BarChart3 className="h-4 w-4" />
                    <span>Column</span>
                  </button>

                  <button
                    type="button"
                    disabled={!hasChart}
                    onClick={() => handleChangeChartType('bar')}
                    className={`flex flex-col items-center gap-1 rounded-xl border p-2.5 text-xs font-semibold transition-all ${
                      !hasChart
                        ? 'cursor-not-allowed border-slate-200 bg-slate-50 text-slate-400'
                        : chartType === 'bar'
                        ? 'border-[#188038] bg-[#E6F4EA] text-[#137333]'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <AlignLeft className="h-4 w-4" />
                    <span>Bar</span>
                  </button>

                  <button
                    type="button"
                    data-testid="unit5-pie-btn"
                    disabled={!hasChart}
                    onClick={() => handleChangeChartType('pie')}
                    className={`flex flex-col items-center gap-1 rounded-xl border p-2.5 text-xs font-semibold transition-all ${
                      !hasChart
                        ? 'cursor-not-allowed border-slate-200 bg-slate-50 text-slate-400'
                        : chartType === 'pie'
                        ? 'border-[#188038] bg-[#188038] text-white'
                        : 'border-amber-300 bg-amber-50 text-amber-900 hover:border-[#188038] hover:bg-[#E6F4EA]'
                    }`}
                  >
                    <PieChart className="h-4 w-4" />
                    <span>Pie chart</span>
                  </button>
                </div>
              </div>

              {/* Chart Title Editor */}
              <form onSubmit={handleSaveTitle} className="space-y-2 border-t border-slate-100 pt-4">
                <label
                  htmlFor="unit5-title-input"
                  className="block text-xs font-bold text-slate-600"
                >
                  2. แก้ไขชื่อกราฟ (Customize &gt; Chart title)
                </label>
                <div className="flex gap-2">
                  <input
                    id="unit5-title-input"
                    data-testid="unit5-title-input"
                    type="text"
                    disabled={!hasChart}
                    value={titleDraft}
                    onChange={(e) => setTitleDraft(e.target.value)}
                    placeholder="เช่น สรุปยอดขายเครื่องดื่ม"
                    className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-[#188038] focus:outline-none focus:ring-2 focus:ring-[#188038]/20 disabled:cursor-not-allowed disabled:bg-slate-100"
                  />
                  <button
                    type="submit"
                    data-testid="unit5-title-save"
                    disabled={!hasChart}
                    className="shrink-0 rounded-xl bg-[#188038] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#137333] disabled:cursor-not-allowed disabled:bg-slate-300"
                  >
                    บันทึกชื่อ
                  </button>
                </div>
                {!hasChart && (
                  <p className="text-[11px] text-slate-400">
                    * กดสร้างแผนภูมิก่อน จึงจะปรับแต่งในแผงนี้ได้
                  </p>
                )}
              </form>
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
              กราฟยอดขาย
            </span>
          </div>
          <span className="hidden items-center gap-1 text-[11px] text-slate-500 sm:inline-flex">
            <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
            ใน Google Sheets จริงสามารถกดจุด 3 จุดมุมขวาบนของกราฟ &gt; Download &gt; PNG เพื่อนำไปใส่สไลด์ได้
          </span>
        </div>
      </section>

      {/* Takeaway Tip */}
      <aside className="flex items-start gap-3 rounded-2xl border border-[#CEEAD6] bg-[#E6F4EA]/50 p-4 text-sm text-slate-700">
        <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-[#188038]" />
        <div>
          <span className="font-bold text-[#137333]">เลือกกราฟให้ถูกงาน: </span>
          ถ้าต้องการเปรียบเทียบว่าใครมากสุด-น้อยสุด ใช้ <strong>Column / Bar Chart</strong>,
          ถ้าต้องการดูสัดส่วนเป็นเปอร์เซ็นต์ ใช้ <strong>Pie Chart</strong> และถ้าดูแนวโน้มตามเวลา (เช่น รายเดือน)
          ให้ใช้ <strong>Line Chart (กราฟเส้น)</strong> ครับ
        </div>
      </aside>
    </div>
  );
}
