import { useState, useRef, useEffect } from 'react';
import {
  FileSpreadsheet,
  Cloud,
  ArrowDownAZ,
  Filter,
  Sparkles,
  Check,
  BookOpen,
  Plus,
  X,
  ChevronDown,
  Lightbulb,
} from 'lucide-react';
import MissionChecklist from '../components/MissionChecklist';

const INITIAL_PRODUCTS = [
  { id: 'p1', order: '1', name: 'แฟ้มสันกว้าง A4', category: 'อุปกรณ์สำนักงาน', price: 125 },
  { id: 'p2', order: '', name: 'ปากกาเจลสีน้ำเงิน', category: 'เครื่องเขียน', price: 35 },
  { id: 'p3', order: '', name: 'กระดาษถ่ายเอกสาร A4 (1 รีม)', category: 'กระดาษ', price: 145 },
  { id: 'p4', order: '', name: 'ไม้บรรทัดเหล็ก 30 ซม.', category: 'เครื่องเขียน', price: 40 },
  { id: 'p5', order: '', name: 'เครื่องคิดเลขตั้งโต๊ะ', category: 'อุปกรณ์คำนวณ', price: 290 },
];

export default function Unit2Page({
  unitProgress,
  allDone,
  onCompleteMission,
  onResetProgress,
  onNavigate,
}) {
  const [rows, setRows] = useState(INITIAL_PRODUCTS);
  const [isAutoFilled, setIsAutoFilled] = useState(false);
  const [isSorted, setIsSorted] = useState(false);
  const [priceFilter, setPriceFilter] = useState('all'); // 'all' | 'gt100' | 'lte100'
  const [filterDropdownOpen, setFilterDropdownOpen] = useState(false);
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

  // Mission 1: AutoFill 1 -> 5
  const handleAutoFill = () => {
    setRows((prev) =>
      prev.map((item, idx) => ({
        ...item,
        order: String(idx + 1),
      }))
    );
    setIsAutoFilled(true);
    if (!unitProgress.autoFill) {
      onCompleteMission('unit2', 'autoFill');
      showToast('สำเร็จข้อ 1! เติมลำดับเลข 1–5 ด้วย AutoFill เรียบร้อยแล้ว');
    } else {
      showToast('เติมลำดับเลข 1–5 เรียบร้อยแล้ว');
    }
  };

  // Mission 2: Sort A-Z by Product Name (Thai alphabetical order)
  const handleSortAZ = () => {
    setRows((prev) => {
      const sorted = [...prev].sort((a, b) => a.name.localeCompare(b.name, 'th'));
      // If already AutoFilled, keep clean sequential display or preserve items cleanly
      return sorted;
    });
    setIsSorted(true);
    if (!unitProgress.sortAZ) {
      onCompleteMission('unit2', 'sortAZ');
      showToast('สำเร็จข้อ 2! เรียงลำดับรายชื่อสินค้า A-Z (ก-ฮ) เรียบร้อยแล้ว');
    } else {
      showToast('เรียงลำดับข้อมูล A-Z แล้ว');
    }
  };

  // Mission 3: Filter Price > 100
  const handleApplyFilter = (mode) => {
    setPriceFilter(mode);
    setFilterDropdownOpen(false);
    if (mode === 'gt100') {
      if (!unitProgress.filterOver100) {
        onCompleteMission('unit2', 'filterOver100');
        showToast('สำเร็จข้อ 3! กรองเฉพาะสินค้าที่ราคาเกิน 100 บาทเรียบร้อยแล้ว');
      } else {
        showToast('กำลังแสดงเฉพาะสินค้าที่ราคาเกิน 100 บาท');
      }
    } else if (mode === 'all') {
      showToast('ล้างตัวกรองแล้ว แสดงสินค้าทั้งหมด 5 รายการ');
    } else {
      showToast('กำลังกรองสินค้าราคาไม่เกิน 100 บาท (ภารกิจข้อ 3 ให้กรองเกิน 100 บาทนะครับ)');
    }
  };

  const handleResetSandbox = () => {
    setRows(INITIAL_PRODUCTS);
    setIsAutoFilled(false);
    setIsSorted(false);
    setPriceFilter('all');
    setFilterDropdownOpen(false);
    onResetProgress('unit2');
    showToast('รีเซ็ตตารางฝึกปฏิบัติหน่วยที่ 2 เรียบร้อย');
  };

  const visibleRows = rows.filter((item) => {
    if (priceFilter === 'gt100') return item.price > 100;
    if (priceFilter === 'lte100') return item.price <= 100;
    return true;
  });

  const missions = [
    {
      id: 'autoFill',
      title: 'ใช้ AutoFill เติมเลขลำดับ 1–5',
      hint: 'กดปุ่ม "จำลองลาก AutoFill (1 → 5)" หรือแตะจุดสีน้ำเงินมุมขวาล่างของช่อง A2',
      done: unitProgress.autoFill,
    },
    {
      id: 'sortAZ',
      title: 'เรียงลำดับข้อมูล (Sort A-Z)',
      hint: 'กดปุ่ม "Sort A-Z" บนแถบเครื่องมือ เพื่อเรียงรายชื่อสินค้าตามตัวอักษร ก–ฮ',
      done: unitProgress.sortAZ,
    },
    {
      id: 'filterOver100',
      title: 'กรองสินค้าราคาเกิน 100 บาท (Filter)',
      hint: 'กดปุ่ม "Filter: ราคา > 100 บาท" หรือคลิกไอคอนกรวยที่คอลัมน์ราคาเพื่อคัดกรอง',
      done: unitProgress.filterOver100,
    },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Unit Header */}
      <header className="rounded-3xl border border-[#CEEAD6] bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#188038]">
          <span className="rounded-full bg-[#E6F4EA] px-3 py-1">หน่วยที่ 2</span>
          <span className="text-slate-400">•</span>
          <span>Manage Row & Column</span>
        </div>
        <h1 className="mt-2.5 text-2xl font-bold text-slate-900 sm:text-3xl">
          ปรับแต่งข้อมูลในแผ่นงาน (Manage Row & Column)
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          เมื่อข้อมูลในตารางมีหลายรายการ เราไม่จำเป็นต้องมานั่งพิมพ์เลขลำดับทีละบรรทัดหรือไล่สายตาหาสินค้าเอง
          มาฝึกใช้ 3 เครื่องมือยอดฮิตใน Google Sheets ได้แก่ <strong>AutoFill</strong>,{' '}
          <strong>Sort (เรียงลำดับ)</strong> และ <strong>Filter (ตัวกรองข้อมูล)</strong> กันครับ
        </p>

        {/* Quick Concept Cards */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#188038]">
              <Sparkles className="h-4 w-4" />
              1. AutoFill (เติมอัตโนมัติ)
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              ลากจุดสีน้ำเงินมุมขวาล่างของเซลล์ (Fill Handle) ลงมา เพื่อรันเลขลำดับ 1, 2, 3... หรือวัน-เดือน ได้ทันที
            </p>
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#188038]">
              <ArrowDownAZ className="h-4 w-4" />
              2. Sort A-Z (เรียงลำดับ)
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              ไปที่ <code className="rounded bg-white px-1 py-0.5 font-mono">Data &gt; Sort range</code>{' '}
              เพื่อจัดเรียงชื่อจาก ก-ฮ หรือเรียงราคาจากน้อยไปมากได้ในคลิกเดียว
            </p>
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#188038]">
              <Filter className="h-4 w-4" />
              3. Filter (กรองข้อมูล)
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              เปิดใช้งานที่ <code className="rounded bg-white px-1 py-0.5 font-mono">Data &gt; Create a filter</code>{' '}
              แล้วเลือกเงื่อนไข เช่น แสดงเฉพาะสินค้าที่ราคาเกิน 100 บาท
            </p>
          </div>
        </div>
      </header>

      {/* Mission Checklist */}
      <MissionChecklist
        unitTitle="หน่วยที่ 2"
        missions={missions}
        allDone={allDone}
        onResetSandbox={handleResetSandbox}
        nextActionLabel="ไปต่อหน่วยที่ 3"
        onNextAction={() => onNavigate('unit3')}
      />

      {/* Interactive Toast Feedback */}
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
        {/* Sandbox Title Bar */}
        <div className="border-b border-slate-200 bg-[#F9FBFD] px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#188038] text-white">
                <FileSpreadsheet className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-900">
                    รายการสินค้าและราคา_ร้านสหกรณ์ปวช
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
                  <span>Format</span>
                  <span className="rounded bg-[#E6F4EA] px-1.5 font-bold text-[#188038]">
                    Data
                  </span>
                  <span>Tools</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sandbox Touch-Friendly Action Toolbar */}
          <div className="mt-3 flex flex-wrap items-center gap-2.5 rounded-xl border border-slate-200 bg-[#EDF2FA] p-2.5">
            {/* Button 1: AutoFill */}
            <button
              type="button"
              data-testid="unit2-autofill-btn"
              onClick={handleAutoFill}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold shadow-xs transition-all active:scale-[0.98] sm:text-sm ${
                isAutoFilled
                  ? 'border border-[#188038] bg-[#E6F4EA] text-[#137333]'
                  : 'bg-[#188038] text-white hover:bg-[#137333]'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              จำลองลาก AutoFill (1 → 5)
            </button>

            {/* Button 2: Sort A-Z */}
            <button
              type="button"
              data-testid="unit2-sort-btn"
              onClick={handleSortAZ}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold shadow-xs transition-all active:scale-[0.98] sm:text-sm ${
                isSorted
                  ? 'border border-[#188038] bg-[#E6F4EA] text-[#137333]'
                  : 'border border-slate-300 bg-white text-slate-800 hover:border-[#188038] hover:bg-[#E6F4EA]/50'
              }`}
            >
              <ArrowDownAZ className="h-4 w-4 text-[#188038]" />
              Sort A-Z (เรียง ก–ฮ)
            </button>

            {/* Button 3: Filter > 100 */}
            <div className="relative">
              <button
                type="button"
                data-testid="unit2-filter-btn"
                onClick={() =>
                  handleApplyFilter(priceFilter === 'gt100' ? 'all' : 'gt100')
                }
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold shadow-xs transition-all active:scale-[0.98] sm:text-sm ${
                  priceFilter === 'gt100'
                    ? 'bg-[#188038] text-white'
                    : 'border border-slate-300 bg-white text-slate-800 hover:border-[#188038] hover:bg-[#E6F4EA]/50'
                }`}
              >
                <Filter className="h-4 w-4" />
                {priceFilter === 'gt100'
                  ? 'Filter: ราคา > 100 บาท (กำลังใช้งาน)'
                  : 'Filter: กรองราคา > 100 บาท'}
              </button>
            </div>

            {priceFilter !== 'all' && (
              <button
                type="button"
                onClick={() => handleApplyFilter('all')}
                className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-2 text-xs font-semibold text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
              >
                <X className="h-3.5 w-3.5" />
                ล้างตัวกรอง
              </button>
            )}
          </div>
        </div>

        {/* Filter Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-2 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono font-bold text-slate-700">
              A2:D6
            </span>
            <span className="font-serif font-bold italic text-slate-400">fx</span>
            <span>
              แสดงข้อมูล{' '}
              <strong className="text-[#188038]">{visibleRows.length}</strong> จาก{' '}
              <strong>{rows.length}</strong> รายการ
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {isSorted && (
              <span className="rounded-full bg-[#E6F4EA] px-2.5 py-0.5 text-[11px] font-semibold text-[#137333]">
                เรียงชื่อ A–Z แล้ว
              </span>
            )}
            {priceFilter === 'gt100' && (
              <span className="rounded-full bg-[#188038] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                เงื่อนไขกรอง: ราคา &gt; 100 บาท
              </span>
            )}
          </div>
        </div>

        {/* Spreadsheet Grid (overflow-x-auto) */}
        <div className="overflow-x-auto sheet-scroll bg-white">
          <table className="w-full min-w-[580px] border-collapse text-left text-sm">
            <thead>
              {/* Column Letters */}
              <tr className="bg-[#F8F9FA] text-xs font-bold text-slate-600 select-none">
                <th className="w-12 border-b border-r border-slate-300 bg-[#F1F3F4] py-2 text-center" />
                <th className="w-28 border-b border-r border-slate-300 py-2 text-center">
                  A
                </th>
                <th className="border-b border-r border-slate-300 py-2 text-center">
                  B
                </th>
                <th className="w-44 border-b border-r border-slate-300 py-2 text-center">
                  C
                </th>
                <th className="w-40 border-b border-r border-slate-300 py-2 text-center">
                  D
                </th>
              </tr>

              {/* Row 1: Table Header with Filter Funnel on Column D */}
              <tr className="bg-[#E6F4EA]/50 text-xs font-bold text-slate-800 sm:text-sm">
                <td className="border-b border-r border-slate-300 bg-[#F8F9FA] py-2.5 text-center text-xs font-bold text-slate-600">
                  1
                </td>
                <td className="border-b border-r border-slate-200 px-3 py-2.5">
                  ลำดับ
                </td>
                <td className="border-b border-r border-slate-200 px-3 py-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span>รายชื่อสินค้า</span>
                    <button
                      type="button"
                      onClick={handleSortAZ}
                      title="เรียงลำดับ ก-ฮ (Sort A-Z)"
                      className={`rounded p-1 transition-colors ${
                        isSorted
                          ? 'bg-[#188038] text-white'
                          : 'text-slate-500 hover:bg-[#E6F4EA] hover:text-[#188038]'
                      }`}
                    >
                      <ArrowDownAZ className="h-4 w-4" />
                    </button>
                  </div>
                </td>
                <td className="border-b border-r border-slate-200 px-3 py-2.5">
                  หมวดหมู่
                </td>
                <td className="relative border-b border-r border-slate-200 px-3 py-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span>ราคา (บาท)</span>
                    <button
                      type="button"
                      onClick={() => setFilterDropdownOpen((prev) => !prev)}
                      title="เปิดเมนูกรองข้อมูล (Filter)"
                      className={`inline-flex items-center gap-0.5 rounded px-1.5 py-1 text-xs transition-colors ${
                        priceFilter !== 'all'
                          ? 'bg-[#188038] text-white'
                          : 'bg-white text-[#188038] ring-1 ring-[#CEEAD6] hover:bg-[#E6F4EA]'
                      }`}
                    >
                      <Filter className="h-3.5 w-3.5" />
                      <ChevronDown className="h-3 w-3" />
                    </button>
                  </div>

                  {/* Google Sheets-style Filter Popover */}
                  {filterDropdownOpen && (
                    <div className="absolute right-2 top-full z-30 mt-1 w-56 rounded-xl border border-slate-200 bg-white p-2 text-left text-xs font-normal shadow-xl">
                      <div className="border-b border-slate-100 px-2 py-1.5 font-bold text-slate-700">
                        กรองตามเงื่อนไข (Filter by condition)
                      </div>
                      <div className="mt-1 space-y-1">
                        <button
                          type="button"
                          onClick={() => handleApplyFilter('all')}
                          className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left hover:bg-slate-50 ${
                            priceFilter === 'all'
                              ? 'bg-[#E6F4EA] font-bold text-[#137333]'
                              : 'text-slate-700'
                          }`}
                        >
                          <span>แสดงทั้งหมด (All)</span>
                          {priceFilter === 'all' && <Check className="h-3.5 w-3.5" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApplyFilter('gt100')}
                          className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left hover:bg-[#E6F4EA]/60 ${
                            priceFilter === 'gt100'
                              ? 'bg-[#E6F4EA] font-bold text-[#137333]'
                              : 'text-slate-700'
                          }`}
                        >
                          <span>มากกว่า 100 บาท (&gt; 100)</span>
                          {priceFilter === 'gt100' && <Check className="h-3.5 w-3.5" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApplyFilter('lte100')}
                          className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left hover:bg-slate-50 ${
                            priceFilter === 'lte100'
                              ? 'bg-[#E6F4EA] font-bold text-[#137333]'
                              : 'text-slate-700'
                          }`}
                        >
                          <span>ไม่เกิน 100 บาท (&le; 100)</span>
                          {priceFilter === 'lte100' && <Check className="h-3.5 w-3.5" />}
                        </button>
                      </div>
                    </div>
                  )}
                </td>
              </tr>
            </thead>

            <tbody>
              {visibleRows.map((item, idx) => {
                const displayRowNum = idx + 2;
                const isFirstOrderCell = idx === 0;

                return (
                  <tr key={item.id} className="hover:bg-slate-50/80">
                    <td className="border-b border-r border-slate-300 bg-[#F8F9FA] py-3 text-center text-xs font-bold text-slate-600">
                      {displayRowNum}
                    </td>

                    {/* Column A: Order with Authentic Blue Fill Handle on A2 */}
                    <td
                      className={`relative border-b border-r border-slate-200 px-3 py-3 text-center font-semibold ${
                        isFirstOrderCell && !isAutoFilled
                          ? 'border-2 border-[#1A73E8] bg-blue-50/40 text-slate-900'
                          : isAutoFilled
                          ? 'bg-[#E6F4EA]/30 text-[#137333]'
                          : 'text-slate-400'
                      }`}
                    >
                      {item.order ? (
                        item.order
                      ) : (
                        <span className="text-xs italic text-slate-300">ว่าง</span>
                      )}

                      {/* Clickable Blue Fill Handle on Cell A2 */}
                      {isFirstOrderCell && !isAutoFilled && (
                        <button
                          type="button"
                          onClick={handleAutoFill}
                          title="คลิกจุด Fill Handle เพื่อเติมเลข 1–5 อัตโนมัติ"
                          aria-label="Fill Handle เติมเลข 1 ถึง 5 อัตโนมัติ"
                          className="absolute -right-2 -bottom-2 z-20 flex h-4 w-4 cursor-crosshair items-center justify-center rounded-full border-2 border-white bg-[#1A73E8] shadow-sm transition-transform hover:scale-125"
                        />
                      )}
                    </td>

                    <td className="border-b border-r border-slate-200 px-3 py-3 font-medium text-slate-800">
                      {item.name}
                    </td>
                    <td className="border-b border-r border-slate-200 px-3 py-3 text-slate-600">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                        {item.category}
                      </span>
                    </td>
                    <td className="border-b border-r border-slate-200 px-3 py-3 text-right font-mono font-bold text-slate-800">
                      {item.price.toLocaleString('th-TH')} ฿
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
              สินค้าทั้งหมด
            </span>
          </div>
          <span className="hidden items-center gap-1 text-[11px] text-slate-500 sm:inline-flex">
            <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
            เคล็ดลับ: การใช้ Filter ไม่ได้ลบข้อมูลที่ซ่อนไว้ เมื่อกดล้างตัวกรอง ข้อมูลจะกลับมาครบ
          </span>
        </div>
      </section>

      {/* Takeaway Tip */}
      <aside className="flex items-start gap-3 rounded-2xl border border-[#CEEAD6] bg-[#E6F4EA]/50 p-4 text-sm text-slate-700">
        <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-[#188038]" />
        <div>
          <span className="font-bold text-[#137333]">ข้อควรระวังเมื่อใช้ Sort ในงานจริง: </span>
          ก่อนกด <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs">Data &gt; Sort range</code>{' '}
          อย่าลืมคลุมข้อมูลให้ครบทุกคอลัมน์ (หรือเลือกตัวเลือก <em>Data has header row</em>)
          เพื่อไม่ให้ชื่อสินค้ากับราคาสลับคู่กันผิดแถวนะครับ!
        </div>
      </aside>
    </div>
  );
}
