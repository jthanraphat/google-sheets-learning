import { useState } from 'react';
import {
  FileSpreadsheet,
  Cloud,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Lock,
  Monitor,
  MousePointerClick,
  Plus,
  Clock,
  Layers,
  Info,
  HardDrive,
  ClipboardCheck,
} from 'lucide-react';
import {
  UNITS,
  GETTING_STARTED_STEPS,
  ANATOMY_ITEMS,
  COMPARISON_ROWS,
} from '../data/curriculum';

export default function HomePage({ stats, postTestSummary, onNavigate }) {
  const [selectedPartId, setSelectedPartId] = useState('formula-bar');

  const activePart =
    ANATOMY_ITEMS.find((item) => item.id === selectedPartId) || ANATOMY_ITEMS[0];

  const getUnitStats = (unitId) => {
    return stats.units?.[unitId] || { done: false, count: 0, total: 3 };
  };

  const nextIncompleteUnit =
    UNITS.find((u) => !getUnitStats(u.id).done)?.id || 'unit1';
  const nextUnitObj = UNITS.find((u) => u.id === nextIncompleteUnit);
  const allCourseDone = stats.completedUnits === stats.availableUnits;

  const highlightClass = (partId) =>
    selectedPartId === partId
      ? 'ring-2 ring-[#188038] bg-[#E6F4EA] text-[#137333] z-10'
      : 'hover:bg-[#E6F4EA]/60 cursor-pointer';

  return (
    <div className="space-y-8 pb-12">
      {/* Course Completion Celebration Banner (when all 7 units / 21 missions are done) */}
      {allCourseDone && (
        <section
          data-testid="course-complete-banner"
          className="animate-pop-in flex flex-col items-start justify-between gap-4 rounded-3xl border-2 border-[#188038] bg-[#E6F4EA] p-6 shadow-sm sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#188038] text-white shadow-sm">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <div>
              <div className="text-lg font-extrabold text-[#137333]">
                ยินดีด้วย! คุณเรียนจบครบทั้ง 7 หน่วย (21/21 ภารกิจ) แล้ว 🎉🎓
              </div>
              <p className="mt-1 text-sm text-slate-700">
                คุณพร้อมใช้งาน Google Sheets ในห้องเรียน ปวช. และการทำงานจริง ตั้งแต่พื้นฐาน สูตรคำนวณ กราฟ ไปจนถึงการแชร์และส่งออกไฟล์แล้ว!
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Hero + Progress Dashboard */}
      <section className="relative overflow-hidden rounded-3xl border border-[#CEEAD6] bg-gradient-to-br from-[#E6F4EA] via-white to-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#CEEAD6] bg-white px-3.5 py-1 text-xs font-semibold text-[#188038] shadow-xs">
              <Sparkles className="h-3.5 w-3.5" />
              สื่อการสอนออนไลน์ระดับ ปวช. • ไม่มีพื้นฐานก็เรียนได้
            </div>
            <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Google Sheets สำหรับผู้เริ่มต้น
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              ฝึกใช้งานตารางคำนวณออนไลน์แบบจับมือทำ ตั้งแต่เปิดไฟล์ใน Google Drive
              ไปจนถึงการจัดการแถว คอลัมน์ เรียงลำดับ และกรองข้อมูล พร้อม{' '}
              <span className="font-semibold text-[#188038]">
                สนามฝึกจำลอง (Interactive Sandbox)
              </span>{' '}
              ที่กดลองทำจริงได้ทันทีบนหน้าเว็บ
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate(nextIncompleteUnit)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#188038] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#137333] active:scale-[0.98]"
              >
                {stats.completedMissions === 0
                  ? 'เริ่มเรียนหน่วยที่ 1 เลย'
                  : allCourseDone
                  ? 'ทบทวนบทเรียนตั้งแต่หน่วยที่ 1'
                  : `เรียนต่อ: หน่วยที่ ${nextUnitObj?.number || 1}`}
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#curriculum-roadmap"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                <Layers className="h-4 w-4 text-[#188038]" />
                ดูแผนผังบทเรียน 7 หน่วย
              </a>
            </div>
          </div>

          {/* Live Progress Card */}
          <div className="w-full shrink-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:w-80">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wide text-slate-400">
                ความคืบหน้าของคุณ
              </span>
              <span className="rounded-full bg-[#E6F4EA] px-2.5 py-0.5 text-xs font-bold text-[#188038]">
                {allCourseDone ? 'จบหลักสูตรแล้ว 🎓' : 'ครบทั้ง 7 หน่วย'}
              </span>
            </div>
            <div className="mt-3 flex items-end justify-between">
              <div>
                <div className="text-3xl font-extrabold text-[#188038]">
                  {stats.overallPercent}%
                </div>
                <div className="text-xs text-slate-500">
                  สำเร็จ {stats.completedMissions} จาก {stats.totalMissions} ภารกิจฝึกปฏิบัติ
                </div>
              </div>
              <div className="text-right text-xs font-medium text-slate-600">
                ผ่านแล้ว{' '}
                <span className="font-bold text-slate-900">
                  {stats.completedUnits}/{stats.availableUnits}
                </span>{' '}
                หน่วย
              </div>
            </div>
            <div
              className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-100"
              role="progressbar"
              aria-valuenow={stats.overallPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full bg-[#188038] transition-all duration-500"
                style={{ width: `${stats.overallPercent}%` }}
              />
            </div>
            <div className="mt-4 grid grid-cols-7 gap-1.5 text-xs">
              {UNITS.map((u) => {
                const st = getUnitStats(u.id);
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => onNavigate(u.id)}
                    title={`หน่วยที่ ${u.number}: ${u.title}`}
                    className={`flex flex-col items-center justify-center rounded-lg border py-1.5 font-bold transition-colors ${
                      st.done
                        ? 'border-[#188038] bg-[#188038] text-white'
                        : st.count > 0
                        ? 'border-[#CEEAD6] bg-[#E6F4EA] text-[#137333]'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span className="text-[11px]">{u.number}</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-center text-[11px] text-slate-500">
              แตะเลขหน่วย 1–7 เพื่อข้ามไปฝึกปฏิบัติได้ทันที
            </p>
          </div>
        </div>
      </section>

      {/* Section 1: Step-by-Step Guide to Open Google Sheets via Google Drive */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#188038]">
              Getting Started
            </span>
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
              วิธีเข้าใช้งาน Google Sheets ผ่าน Google Drive (4 ขั้นตอนง่ายๆ)
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            <Cloud className="h-4 w-4 text-[#188038]" />
            ไม่ต้องลงโปรแกรม ใช้แค่บัญชี Gmail
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GETTING_STARTED_STEPS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#188038] text-sm font-bold text-white">
                  {item.step}
                </span>
                <span className="rounded-lg bg-[#E6F4EA] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#137333]">
                  {item.engPath}
                </span>
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                {item.detail}
              </p>
              <div className="mt-4 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
                <span className="font-bold text-[#188038]">Tip: </span>
                {item.tip}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Interactive Screen Anatomy Diagram */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#188038]">
              <MousePointerClick className="h-4 w-4" />
              Interactive Diagram
            </span>
            <h2 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
              รู้จักส่วนประกอบหน้าจอ Google Sheets
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              ลอง<strong>เอาเมาส์ชี้หรือแตะ</strong>ที่จุดต่างๆ บนหน้าจอจำลอง หรือกดปุ่มชื่อส่วนประกอบด้านล่างเพื่อดูคำอธิบาย
            </p>
          </div>
        </div>

        {/* Interactive Selector Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {ANATOMY_ITEMS.map((item) => {
            const isSelected = selectedPartId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedPartId(item.id)}
                onMouseEnter={() => setSelectedPartId(item.id)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  isSelected
                    ? 'border-[#188038] bg-[#188038] text-white shadow-xs'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#188038]/50 hover:bg-[#E6F4EA]/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          {/* Interactive Mockup Window */}
          <div className="min-w-0 lg:col-span-7">
            <div className="overflow-x-auto sheet-scroll rounded-2xl border border-slate-300 bg-white shadow-inner">
              <div className="min-w-[460px] select-none">
                {/* 1. Title & Menu Bar */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedPartId('title-bar')}
                  onMouseEnter={() => setSelectedPartId('title-bar')}
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedPartId('title-bar')}
                  className={`relative border-b border-slate-200 px-3 py-2.5 transition-all ${highlightClass(
                    'title-bar'
                  )}`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#188038] text-white">
                      <FileSpreadsheet className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-slate-800">
                          บัญชีรายรับร้านค้า_ปวช1
                        </span>
                        <span className="rounded bg-[#E6F4EA] px-1.5 py-0.5 text-[10px] font-bold text-[#188038]">
                          Title & Menu Bar
                        </span>
                      </div>
                      <div className="mt-0.5 flex flex-wrap gap-3 text-[11px] text-slate-600">
                        <span className="font-medium">File</span>
                        <span>Edit</span>
                        <span>View</span>
                        <span>Insert</span>
                        <span>Format</span>
                        <span>Data</span>
                        <span>Tools</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Formula Bar */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedPartId('formula-bar')}
                  onMouseEnter={() => setSelectedPartId('formula-bar')}
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedPartId('formula-bar')}
                  className={`relative flex items-center gap-2 border-b border-slate-200 bg-slate-50/70 px-3 py-2 text-xs transition-all ${highlightClass(
                    'formula-bar'
                  )}`}
                >
                  <span className="rounded border border-slate-300 bg-white px-2 py-0.5 font-mono font-bold text-slate-700">
                    B2
                  </span>
                  <span className="font-serif text-sm font-bold italic text-slate-500">
                    fx
                  </span>
                  <div className="flex-1 rounded border border-slate-200 bg-white px-2.5 py-1 font-mono text-slate-700">
                    สมุดปกแข็ง 80 แกรม
                  </div>
                  <span className="rounded bg-[#188038]/10 px-1.5 py-0.5 text-[10px] font-bold text-[#188038]">
                    Formula Bar
                  </span>
                </div>

                {/* 3. Grid with Column Header, Row Header, and Active Cell */}
                <div className="grid grid-cols-[44px_1fr_1.4fr_1fr] text-xs">
                  {/* Top-left corner */}
                  <div className="border-b border-r border-slate-300 bg-slate-100" />
                  {/* Column Headers */}
                  {['A', 'B', 'C'].map((col) => (
                    <div
                      key={col}
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedPartId('column-header')}
                      onMouseEnter={() => setSelectedPartId('column-header')}
                      onKeyDown={(e) =>
                        e.key === 'Enter' && setSelectedPartId('column-header')
                      }
                      className={`border-b border-r border-slate-300 bg-slate-100 py-1.5 text-center font-bold text-slate-600 transition-all ${highlightClass(
                        'column-header'
                      )}`}
                    >
                      {col}
                    </div>
                  ))}

                  {/* Row 1 */}
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedPartId('row-header')}
                    onMouseEnter={() => setSelectedPartId('row-header')}
                    onKeyDown={(e) => e.key === 'Enter' && setSelectedPartId('row-header')}
                    className={`border-b border-r border-slate-300 bg-slate-100 py-2 text-center font-bold text-slate-600 transition-all ${highlightClass(
                      'row-header'
                    )}`}
                  >
                    1
                  </div>
                  <div className="border-b border-r border-slate-200 bg-slate-50/50 px-2.5 py-2 font-semibold text-slate-700">
                    ลำดับ
                  </div>
                  <div className="border-b border-r border-slate-200 bg-slate-50/50 px-2.5 py-2 font-semibold text-slate-700">
                    รายการสินค้า
                  </div>
                  <div className="border-b border-r border-slate-200 bg-slate-50/50 px-2.5 py-2 font-semibold text-slate-700">
                    ราคา (บาท)
                  </div>

                  {/* Row 2 (Contains Active Cell B2) */}
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedPartId('row-header')}
                    onMouseEnter={() => setSelectedPartId('row-header')}
                    onKeyDown={(e) => e.key === 'Enter' && setSelectedPartId('row-header')}
                    className={`border-b border-r border-slate-300 bg-slate-100 py-2 text-center font-bold text-slate-600 transition-all ${highlightClass(
                      'row-header'
                    )}`}
                  >
                    2
                  </div>
                  <div className="border-b border-r border-slate-200 px-2.5 py-2 text-slate-700">
                    1
                  </div>
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedPartId('active-cell')}
                    onMouseEnter={() => setSelectedPartId('active-cell')}
                    onKeyDown={(e) =>
                      e.key === 'Enter' && setSelectedPartId('active-cell')
                    }
                    className={`relative border-2 border-[#1A73E8] bg-blue-50/40 px-2.5 py-2 font-medium text-slate-900 transition-all ${
                      selectedPartId === 'active-cell'
                        ? 'ring-2 ring-[#188038] ring-offset-1'
                        : 'cursor-pointer'
                    }`}
                  >
                    สมุดปกแข็ง 80 แกรม
                    {/* Blue Fill Handle Dot */}
                    <span className="absolute -right-1.5 -bottom-1.5 h-3 w-3 rounded-full border-2 border-white bg-[#1A73E8]" />
                  </div>
                  <div className="border-b border-r border-slate-200 px-2.5 py-2 text-right text-slate-700">
                    45
                  </div>

                  {/* Row 3 */}
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedPartId('row-header')}
                    onMouseEnter={() => setSelectedPartId('row-header')}
                    onKeyDown={(e) => e.key === 'Enter' && setSelectedPartId('row-header')}
                    className={`border-b border-r border-slate-300 bg-slate-100 py-2 text-center font-bold text-slate-600 transition-all ${highlightClass(
                      'row-header'
                    )}`}
                  >
                    3
                  </div>
                  <div className="border-b border-r border-slate-200 px-2.5 py-2 text-slate-700">
                    2
                  </div>
                  <div className="border-b border-r border-slate-200 px-2.5 py-2 text-slate-700">
                    แฟ้มสันกว้าง A4
                  </div>
                  <div className="border-b border-r border-slate-200 px-2.5 py-2 text-right text-slate-700">
                    120
                  </div>
                </div>

                {/* 4. Sheet Tabs Bar */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedPartId('sheet-tabs')}
                  onMouseEnter={() => setSelectedPartId('sheet-tabs')}
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedPartId('sheet-tabs')}
                  className={`flex items-center gap-2 bg-slate-100 px-3 py-2 text-xs transition-all ${highlightClass(
                    'sheet-tabs'
                  )}`}
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-slate-600 shadow-2xs">
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                  <span className="rounded-t-md border-b-2 border-[#188038] bg-white px-3 py-1 font-bold text-[#188038]">
                    Sheet1
                  </span>
                  <span className="px-2 py-1 text-slate-500">สรุปยอด</span>
                  <span className="ml-auto rounded bg-[#188038]/10 px-1.5 py-0.5 text-[10px] font-bold text-[#188038]">
                    Sheet Tabs
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Explanation Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#CEEAD6] bg-[#E6F4EA]/50 p-5 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#188038] shadow-2xs">
                <Info className="h-3.5 w-3.5" />
                {activePart.badge}
              </div>
              <h3 className="mt-3 text-lg font-bold text-slate-900">
                {activePart.thaiTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {activePart.description}
              </p>
            </div>
            <div className="mt-5 rounded-xl border border-[#CEEAD6] bg-white p-3.5 text-xs leading-relaxed text-slate-600">
              <div className="font-bold text-[#188038]">จำง่ายๆ ไว้ใช้งานจริง:</div>
              <p className="mt-1">{activePart.example}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Comparison Table */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#188038]">
              Why Google Sheets?
            </span>
            <h2 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
              เปรียบเทียบ: Google Sheets กับ โปรแกรมตารางแบบเดิม
            </h2>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto sheet-scroll rounded-2xl border border-slate-200">
          <table className="w-full min-w-[620px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="w-1/4 px-4 py-3.5 font-bold text-slate-700">
                  หัวข้อเปรียบเทียบ
                </th>
                <th className="w-[38%] bg-[#E6F4EA] px-4 py-3.5 font-bold text-[#137333]">
                  <span className="inline-flex items-center gap-2">
                    <Cloud className="h-4 w-4 text-[#188038]" />
                    Google Sheets (Cloud Auto-save & Version History)
                  </span>
                </th>
                <th className="w-[37%] px-4 py-3.5 font-bold text-slate-600">
                  <span className="inline-flex items-center gap-2">
                    <HardDrive className="h-4 w-4 text-slate-400" />
                    โปรแกรมตารางแบบเดิม (Offline)
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.topic} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3.5 font-semibold text-slate-800">
                    {row.topic}
                  </td>
                  <td className="bg-[#E6F4EA]/30 px-4 py-3.5 text-slate-700">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#188038]" />
                      <span>{row.sheets}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">
                    <div className="flex items-start gap-2">
                      <Monitor className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                      <span>{row.traditional}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 4: 7-Unit Curriculum Roadmap */}
      <section id="curriculum-roadmap" className="space-y-4 scroll-mt-20">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#188038]">
              Course Roadmap
            </span>
            <h2 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
              แผนผังบทเรียนทั้ง 7 หน่วย
            </h2>
          </div>
          <p className="text-xs text-slate-500 sm:text-sm">
            เปิดให้ฝึกปฏิบัติครบทุกหน่วยแล้ว (ทั้งหมด 7 หน่วย • 21 ภารกิจ)
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {UNITS.map((unit) => {
            const isAvailable = unit.status === 'available';
            const unitStat = getUnitStats(unit.id);

            return (
              <div
                key={unit.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-all ${
                  isAvailable
                    ? unitStat.done
                      ? 'border-[#188038]/40 bg-[#E6F4EA]/40 shadow-xs'
                      : 'border-slate-200 bg-white shadow-xs hover:border-[#188038]/50 hover:shadow-md'
                    : 'border-dashed border-slate-200 bg-slate-50/80'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold ${
                          isAvailable
                            ? unitStat.done
                              ? 'bg-[#188038] text-white'
                              : 'bg-[#E6F4EA] text-[#188038]'
                            : 'bg-slate-200 text-slate-500'
                        }`}
                      >
                        {unitStat.done ? (
                          <CheckCircle2 className="h-5 w-5" />
                        ) : (
                          unit.number
                        )}
                      </span>
                      <div>
                        <div className="text-xs font-bold text-[#188038]">
                          หน่วยที่ {unit.number} • {unit.engTitle}
                        </div>
                        <h3
                          className={`text-base font-bold ${
                            isAvailable ? 'text-slate-900' : 'text-slate-600'
                          }`}
                        >
                          {unit.title}
                        </h3>
                      </div>
                    </div>

                    {isAvailable && (
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${
                          unitStat.done
                            ? 'bg-[#188038] text-white'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {unitStat.done
                          ? 'ผ่านแล้ว ✓'
                          : `${unitStat.count}/${unitStat.total} ภารกิจ`}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {unit.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5" />
                    ใช้เวลาประมาณ {unit.duration}
                  </span>

                  {isAvailable ? (
                    <button
                      type="button"
                      onClick={() => onNavigate(unit.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#188038] px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#137333] sm:text-sm"
                    >
                      {unitStat.done ? 'ทบทวนบทเรียน' : 'เข้าฝึกปฏิบัติ'}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-500"
                    >
                      <Lock className="h-3.5 w-3.5" />
                      กำลังพัฒนาในเฟสถัดไป
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Post-Test & Send Results CTA Card */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-3xl border-2 border-[#CEEAD6] bg-gradient-to-r from-[#E6F4EA]/90 via-white to-white p-6 shadow-xs sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#188038] text-white shadow-sm">
              <ClipboardCheck className="h-6 w-6" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#188038]">
                Post-Test &amp; Submit to Teacher
              </div>
              <h3 className="mt-0.5 text-lg font-bold text-slate-900">
                แบบทดสอบหลังเรียน (15 ข้อ) และส่งผลเข้า Google Sheets ครูผู้สอน
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                {postTestSummary
                  ? `คะแนนล่าสุดของคุณ: ${postTestSummary.score}/${postTestSummary.total} (${postTestSummary.percentage}%) — กดเข้าไปดูเฉลยหรือส่งคะแนนให้ครูผู้สอนได้ทันที`
                  : 'เมื่อเรียนครบหรือพร้อมทดสอบความรู้ กดทำแบบทดสอบวัดผลและส่งคะแนนบันทึกให้ครูผู้สอนได้เลย'}
              </p>
            </div>
          </div>
          <button
            type="button"
            data-testid="home-posttest-cta-btn"
            onClick={() => onNavigate('posttest')}
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#188038] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#137333] sm:w-auto"
          >
            {postTestSummary ? 'ดูคะแนน / ส่งผลให้ครู' : 'ทำแบบทดสอบ Post-Test'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
