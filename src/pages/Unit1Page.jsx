import { useState, useRef, useEffect } from 'react';
import {
  FileSpreadsheet,
  Cloud,
  EyeOff,
  Eye,
  MoveHorizontal,
  Pencil,
  Check,
  ChevronUp,
  ChevronDown,
  BookOpen,
  Lightbulb,
  Trash2,
  Plus,
} from 'lucide-react';
import MissionChecklist from '../components/MissionChecklist';

const INITIAL_COL_WIDTHS = {
  A: 80,
  B: 135,
  C: 155,
  D: 120,
};

const INITIAL_ROWS = [
  { id: 1, isHeader: true, A: 'รหัส', B: 'ชื่อ-นามสกุล นักเรียน', C: 'แผนกวิชา', D: 'สถานะ' },
  { id: 2, A: '6701', B: 'นายกิตติพงศ์ วัฒนากูลเจริญ', C: 'คอมพิวเตอร์ธุรกิจ', D: 'มาเรียน' },
  { id: 3, A: '6702', B: 'นางสาวพิมพ์ชนก สุขสวัสดิ์', C: 'การบัญชี', D: 'มาเรียน' },
  {
    id: 4,
    isTargetHide: true,
    A: '9999',
    B: 'ข้อมูลทดสอบ (ซ่อนแถวนี้)',
    C: 'แถวตัวอย่าง',
    D: 'ไม่ใช้งาน',
  },
  { id: 5, A: '6703', B: 'นายธนกฤต แสงทองคำ', C: 'การตลาด', D: 'มาเรียน' },
  { id: 6, A: '6704', B: 'นางสาวณัฐธิดา ใจดี', C: 'คอมพิวเตอร์ธุรกิจ', D: 'มาเรียน' },
];

export default function Unit1Page({
  unitProgress,
  allDone,
  onCompleteMission,
  onResetProgress,
  onNavigate,
}) {
  const [fileName, setFileName] = useState('Untitled spreadsheet');
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [colWidths, setColWidths] = useState(INITIAL_COL_WIDTHS);
  const [resizingCol, setResizingCol] = useState(null);
  const [hiddenRows, setHiddenRows] = useState([]);
  const [selectedRowId, setSelectedRowId] = useState(4);
  const [contextMenu, setContextMenu] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  const dragStateRef = useRef(null);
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

  // Close context menu when clicking outside
  useEffect(() => {
    if (!contextMenu) return;
    const handleClose = () => setContextMenu(null);
    window.addEventListener('click', handleClose);
    return () => window.removeEventListener('click', handleClose);
  }, [contextMenu]);

  // Mission 1: Rename file
  const commitFileName = (nextValue) => {
    const trimmed = nextValue.trim();
    if (!trimmed) {
      setFileName('Untitled spreadsheet');
      setIsEditingTitle(false);
      return;
    }
    setFileName(trimmed);
    setIsEditingTitle(false);
    if (trimmed.toLowerCase() !== 'untitled spreadsheet') {
      if (!unitProgress.renameFile) {
        onCompleteMission('unit1', 'renameFile');
        showToast('สำเร็จข้อ 1! เปลี่ยนชื่อไฟล์เรียบร้อยแล้ว');
      }
    }
  };

  // Mission 2: Drag column border to resize
  const handleResizePointerDown = (e, colKey) => {
    e.preventDefault();
    e.stopPropagation();
    const startX = e.clientX;
    const startWidth = colWidths[colKey];
    setResizingCol(colKey);
    dragStateRef.current = { colKey, startX, startWidth };

    const handlePointerMove = (moveEvent) => {
      if (!dragStateRef.current) return;
      const deltaX = moveEvent.clientX - dragStateRef.current.startX;
      const nextWidth = Math.max(70, Math.min(360, dragStateRef.current.startWidth + deltaX));
      setColWidths((prev) => ({
        ...prev,
        [dragStateRef.current.colKey]: Math.round(nextWidth),
      }));

      // Check mission completion when widened by at least 35px over initial width
      const initialW = INITIAL_COL_WIDTHS[dragStateRef.current.colKey];
      if (nextWidth >= initialW + 35 && !unitProgress.resizeColumn) {
        onCompleteMission('unit1', 'resizeColumn');
        showToast(`สำเร็จข้อ 2! ขยายคอลัมน์ ${dragStateRef.current.colKey} เรียบร้อยแล้ว`);
      }
    };

    const handlePointerUp = () => {
      dragStateRef.current = null;
      setResizingCol(null);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  // Mission 3: Hide row 4
  const handleHideRow = (rowId) => {
    if (rowId === 1) {
      showToast('แนะนำให้คงแถวที่ 1 (หัวตาราง) ไว้ แล้วลองซ่อนแถวที่ 4 นะครับ');
      return;
    }
    setHiddenRows((prev) => (prev.includes(rowId) ? prev : [...prev, rowId]));
    setContextMenu(null);
    if (rowId === 4 && !unitProgress.hideRow) {
      onCompleteMission('unit1', 'hideRow');
      showToast('สำเร็จข้อ 3! ซ่อนแถวที่ 4 เรียบร้อยแล้ว');
    } else if (rowId !== 4) {
      showToast(`ซ่อนแถวที่ ${rowId} แล้ว (ภารกิจข้อ 3 ให้ซ่อนแถวที่ 4 นะครับ)`);
    }
  };

  const handleUnhideRow = (rowId) => {
    setHiddenRows((prev) => prev.filter((id) => id !== rowId));
  };

  const handleRowContextMenu = (e, rowId) => {
    e.preventDefault();
    setSelectedRowId(rowId);
    const rect = e.currentTarget.getBoundingClientRect();
    setContextMenu({
      rowId,
      top: rect.bottom + 4,
      left: Math.min(rect.left + 20, window.innerWidth - 230),
    });
  };

  const handleResetSandbox = () => {
    setFileName('Untitled spreadsheet');
    setIsEditingTitle(false);
    setColWidths(INITIAL_COL_WIDTHS);
    setHiddenRows([]);
    setSelectedRowId(4);
    setContextMenu(null);
    onResetProgress('unit1');
    showToast('รีเซ็ตตารางฝึกปฏิบัติหน่วยที่ 1 เรียบร้อย');
  };

  const missions = [
    {
      id: 'renameFile',
      title: 'เปลี่ยนชื่อไฟล์งานใหม่',
      hint: 'คลิกที่คำว่า "Untitled spreadsheet" มุมซ้ายบน พิมพ์ชื่อใหม่ (เช่น รายชื่อนักเรียน) แล้วกด Enter',
      done: unitProgress.renameFile,
    },
    {
      id: 'resizeColumn',
      title: 'ขยายความกว้างคอลัมน์',
      hint: 'ลากเส้นขอบขวาของหัวคอลัมน์ B ออกไปทางขวา เพื่อให้เห็นชื่อ-นามสกุลครบไม่ถูกตัด',
      done: unitProgress.resizeColumn,
    },
    {
      id: 'hideRow',
      title: 'ซ่อนแถวที่ 4 (ข้อมูลทดสอบ)',
      hint: 'คลิกขวาที่เลขแถว "4" แล้วเลือก Hide row หรือกดปุ่ม "ซ่อนแถวที่ 4" บนแถบเครื่องมือ',
      done: unitProgress.hideRow,
    },
  ];

  const isRow4Hidden = hiddenRows.includes(4);

  return (
    <div className="space-y-6 pb-12">
      {/* Unit Header */}
      <header className="rounded-3xl border border-[#CEEAD6] bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#188038]">
          <span className="rounded-full bg-[#E6F4EA] px-3 py-1">หน่วยที่ 1</span>
          <span className="text-slate-400">•</span>
          <span>Manage Spreadsheet</span>
        </div>
        <h1 className="mt-2.5 text-2xl font-bold text-slate-900 sm:text-3xl">
          จัดการตารางคำนวณ (Manage Spreadsheet)
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          ก่อนเริ่มกรอกข้อมูลหรือคำนวณ เราต้องจัดการพื้นฐานของไฟล์ให้เป็นระเบียบก่อน
          ได้แก่ <strong>การตั้งชื่อไฟล์</strong> ให้หาง่ายใน Google Drive,{' '}
          <strong>การขยายความกว้างคอลัมน์</strong> ไม่ให้ตัวหนังสือล้นช่อง และ{' '}
          <strong>การซ่อนแถว (Hide row)</strong> เพื่อพักข้อมูลที่ไม่ต้องการโชว์โดยไม่ต้องลบทิ้ง
        </p>

        {/* Quick Concept Cards */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#188038]">
              <Pencil className="h-4 w-4" />
              1. ตั้งชื่อไฟล์
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              คลิกข้อความ <code className="rounded bg-white px-1 py-0.5 font-mono">Untitled spreadsheet</code>{' '}
              มุมซ้ายบนแล้วพิมพ์ชื่อใหม่ ระบบบันทึกอัตโนมัติทันที
            </p>
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#188038]">
              <MoveHorizontal className="h-4 w-4" />
              2. ขยายคอลัมน์
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              นำเมาส์ไปชี้ที่เส้นคั่นระหว่างตัวอักษรหัวคอลัมน์ (เช่น ระหว่าง B กับ C) จนเป็นลูกศร 2 ทาง แล้วลากออก
            </p>
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#188038]">
              <EyeOff className="h-4 w-4" />
              3. ซ่อนแถว (Hide row)
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              คลิกขวาที่เลขแถวซ้ายมือแล้วเลือก <code className="rounded bg-white px-1 py-0.5 font-mono">Hide row</code>{' '}
              ข้อมูลยังอยู่ครบ สามารถกดลูกศรเล็กๆ เปิดดูใหม่ได้
            </p>
          </div>
        </div>
      </header>

      {/* Mission Checklist */}
      <MissionChecklist
        unitTitle="หน่วยที่ 1"
        missions={missions}
        allDone={allDone}
        onResetSandbox={handleResetSandbox}
        nextActionLabel="ไปต่อหน่วยที่ 2"
        onNextAction={() => onNavigate('unit2')}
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
        {/* Sandbox Top Title Bar (Authentic Google Sheets Style) */}
        <div className="border-b border-slate-200 bg-[#F9FBFD] px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#188038] text-white">
                <FileSpreadsheet className="h-5 w-5" />
              </div>

              <div className="min-w-0 flex-1">
                {/* Mission 1 Target: File Name Input */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative flex items-center gap-1.5">
                    <input
                      type="text"
                      aria-label="ชื่อไฟล์สเปรดชีต"
                      data-testid="unit1-filename-input"
                      value={fileName}
                      onFocus={(e) => {
                        setIsEditingTitle(true);
                        e.target.select();
                      }}
                      onChange={(e) => setFileName(e.target.value)}
                      onBlur={(e) => commitFileName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.currentTarget.blur();
                        }
                      }}
                      className={`w-56 rounded-lg border px-2.5 py-1 text-sm font-semibold transition-all focus:outline-none sm:w-64 ${
                        isEditingTitle
                          ? 'border-[#1A73E8] bg-white text-slate-900 ring-2 ring-[#1A73E8]/20'
                          : !unitProgress.renameFile
                          ? 'border-amber-400 bg-amber-50/70 text-slate-800 hover:border-[#188038]'
                          : 'border-transparent bg-transparent text-slate-900 hover:border-slate-300 hover:bg-white'
                      }`}
                    />
                    {isEditingTitle && (
                      <button
                        type="button"
                        onMouseDown={(e) => {
                          e.preventDefault();
                          commitFileName(fileName);
                        }}
                        className="rounded-lg bg-[#188038] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#137333]"
                      >
                        บันทึก
                      </button>
                    )}
                    {!unitProgress.renameFile && !isEditingTitle && (
                      <span className="hidden rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800 sm:inline-block">
                        ← คลิกเปลี่ยนชื่อตรงนี้ (ข้อ 1)
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                    <Cloud className="h-4 w-4 text-[#188038]" />
                    <span className="hidden sm:inline">บันทึกใน Drive แล้ว</span>
                  </span>
                </div>

                {/* Fake Authentic Menu Bar */}
                <div className="mt-1 flex flex-wrap gap-3 text-xs text-slate-600">
                  <span className="cursor-default hover:text-slate-900">File</span>
                  <span className="cursor-default hover:text-slate-900">Edit</span>
                  <span className="cursor-default hover:text-slate-900">View</span>
                  <span className="cursor-default hover:text-slate-900">Insert</span>
                  <span className="cursor-default hover:text-slate-900">Format</span>
                  <span className="cursor-default hover:text-slate-900">Data</span>
                  <span className="cursor-default hover:text-slate-900">Tools</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sandbox Action Toolbar (Touch-Friendly Large Buttons) */}
          <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-[#EDF2FA] px-3 py-2">
            <span className="text-xs font-semibold text-slate-600">
              เครื่องมือช่วยฝึก (แตะใช้งานได้บนมือถือ):
            </span>

            {!isRow4Hidden ? (
              <button
                type="button"
                data-testid="unit1-hide-row4-btn"
                onClick={() => handleHideRow(4)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#188038] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#137333] active:scale-[0.98]"
              >
                <EyeOff className="h-4 w-4" />
                ซ่อนแถวที่ 4 (Hide row)
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleUnhideRow(4)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#188038] bg-white px-3.5 py-2 text-xs font-semibold text-[#188038] transition-colors hover:bg-[#E6F4EA]"
              >
                <Eye className="h-4 w-4" />
                เลิกซ่อนแถวที่ 4 (Unhide)
              </button>
            )}

            <div className="ml-auto flex items-center gap-2 text-xs text-slate-600">
              <span>ความกว้างคอลัมน์ B:</span>
              <span
                className={`rounded-md px-2 py-0.5 font-mono font-bold ${
                  unitProgress.resizeColumn
                    ? 'bg-[#E6F4EA] text-[#188038]'
                    : 'bg-white text-slate-700'
                }`}
              >
                {colWidths.B}px
              </span>
            </div>
          </div>
        </div>

        {/* Formula Bar */}
        <div className="flex items-center gap-2 border-b border-slate-200 bg-white px-4 py-1.5 text-xs">
          <span className="w-12 rounded border border-slate-200 bg-slate-50 py-0.5 text-center font-mono font-bold text-slate-700">
            B{selectedRowId}
          </span>
          <span className="font-serif text-sm font-bold italic text-slate-400">fx</span>
          <span className="truncate text-slate-700">
            {INITIAL_ROWS.find((r) => r.id === selectedRowId)?.B || ''}
          </span>
        </div>

        {/* Spreadsheet Grid Container (Responsive overflow-x-auto) */}
        <div className="overflow-x-auto sheet-scroll bg-white">
          <div className="inline-block min-w-full align-middle">
            <table className="border-collapse text-left text-sm" style={{ tableLayout: 'fixed' }}>
              <colgroup>
                <col style={{ width: '54px' }} />
                <col style={{ width: `${colWidths.A}px` }} />
                <col style={{ width: `${colWidths.B}px` }} />
                <col style={{ width: `${colWidths.C}px` }} />
                <col style={{ width: `${colWidths.D}px` }} />
              </colgroup>

              <thead>
                <tr className="bg-[#F8F9FA] text-xs font-bold text-slate-600 select-none">
                  <th className="border-b border-r border-slate-300 bg-[#F1F3F4] py-2 text-center" />
                  {['A', 'B', 'C', 'D'].map((colKey) => {
                    const isTargetColB = colKey === 'B' && !unitProgress.resizeColumn;
                    return (
                      <th
                        key={colKey}
                        className={`relative border-b border-r border-slate-300 py-2 text-center ${
                          resizingCol === colKey
                            ? 'bg-[#E6F4EA] text-[#188038]'
                            : isTargetColB
                            ? 'bg-amber-50/80 text-amber-900'
                            : 'bg-[#F8F9FA]'
                        }`}
                      >
                        <div className="flex items-center justify-center gap-1">
                          <span>{colKey}</span>
                          {isTargetColB && (
                            <span className="text-[10px] font-semibold text-amber-700">
                              (ลากขอบ →)
                            </span>
                          )}
                        </div>

                        {/* Interactive Column Resize Handle (Mouse + Touch Pointer) */}
                        <div
                          role="separator"
                          aria-orientation="vertical"
                          aria-label={`ลากเพื่อปรับความกว้างคอลัมน์ ${colKey}`}
                          data-testid={`unit1-resize-${colKey}`}
                          onPointerDown={(e) => handleResizePointerDown(e, colKey)}
                          className={`group absolute top-0 right-0 z-20 flex h-full w-4 translate-x-1/2 cursor-col-resize touch-none items-center justify-center`}
                          title="กดค้างแล้วลากเพื่อปรับความกว้างคอลัมน์"
                        >
                          <div
                            className={`h-full w-1 transition-colors ${
                              resizingCol === colKey
                                ? 'bg-[#188038]'
                                : isTargetColB
                                ? 'bg-amber-500 group-hover:bg-[#188038]'
                                : 'bg-transparent group-hover:bg-[#1A73E8]'
                            }`}
                          />
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>

              <tbody>
                {INITIAL_ROWS.map((row) => {
                  const isHidden = hiddenRows.includes(row.id);

                  // Render authentic Google Sheets unhide arrow bar for hidden row
                  if (isHidden) {
                    return (
                      <tr key={row.id} className="bg-[#E6F4EA]/50">
                        <td
                          colSpan={5}
                          className="border-b border-slate-300 px-3 py-1 text-xs text-[#137333]"
                        >
                          <button
                            type="button"
                            onClick={() => handleUnhideRow(row.id)}
                            className="inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-0.5 font-semibold text-[#188038] shadow-2xs ring-1 ring-[#CEEAD6] hover:bg-[#E6F4EA]"
                          >
                            <ChevronUp className="h-3 w-3" />
                            <ChevronDown className="-ml-1.5 h-3 w-3" />
                            ซ่อนแถวที่ {row.id} อยู่ (คลิกเพื่อเปิดแสดงอีกครั้ง)
                          </button>
                        </td>
                      </tr>
                    );
                  }

                  const isSelected = selectedRowId === row.id;

                  return (
                    <tr
                      key={row.id}
                      onClick={() => setSelectedRowId(row.id)}
                      className={
                        row.isHeader
                          ? 'bg-slate-50 font-semibold text-slate-800'
                          : row.isTargetHide
                          ? 'bg-amber-50/50 hover:bg-amber-50'
                          : 'hover:bg-slate-50/70'
                      }
                    >
                      {/* Row Header (Supports Right-Click Context Menu) */}
                      <td
                        data-testid={`unit1-row-header-${row.id}`}
                        onContextMenu={(e) => handleRowContextMenu(e, row.id)}
                        title="คลิกขวาเพื่อเปิดเมนูจัดการแถว"
                        className={`cursor-context-menu border-b border-r border-slate-300 py-2.5 text-center text-xs font-bold select-none ${
                          isSelected
                            ? 'bg-[#D3E3FD] text-[#041E49]'
                            : row.isTargetHide
                            ? 'bg-amber-100 text-amber-900'
                            : 'bg-[#F8F9FA] text-slate-600'
                        }`}
                      >
                        {row.id}
                      </td>

                      <td className="truncate border-b border-r border-slate-200 px-3 py-2.5 text-slate-700">
                        {row.A}
                      </td>
                      <td
                        className={`truncate border-b border-r border-slate-200 px-3 py-2.5 ${
                          row.isTargetHide
                            ? 'font-medium text-amber-900'
                            : 'text-slate-800'
                        }`}
                      >
                        {row.B}
                      </td>
                      <td className="truncate border-b border-r border-slate-200 px-3 py-2.5 text-slate-700">
                        {row.C}
                      </td>
                      <td className="truncate border-b border-r border-slate-200 px-3 py-2.5 text-slate-700">
                        {row.D}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Authentic Bottom Sheet Tabs */}
        <div className="flex items-center justify-between border-t border-slate-200 bg-[#F9FBFD] px-4 py-2 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full text-slate-500">
              <Plus className="h-3.5 w-3.5" />
            </span>
            <span className="rounded-t-md border-b-2 border-[#188038] bg-[#E6F4EA] px-3 py-1 font-bold text-[#188038]">
              รายชื่อนักเรียน
            </span>
          </div>
          <span className="hidden items-center gap-1 text-[11px] text-slate-500 sm:inline-flex">
            <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
            เคล็ดลับ: คลิกขวาที่เลขแถว 4 เพื่อลองใช้เมนูเหมือนใน Google Sheets จริง
          </span>
        </div>
      </section>

      {/* Right-Click Context Menu Portal/Overlay */}
      {contextMenu && (
        <div
          style={{ top: contextMenu.top, left: contextMenu.left }}
          className="fixed z-50 w-56 rounded-xl border border-slate-200 bg-white py-1.5 text-sm shadow-xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="border-b border-slate-100 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            จัดการแถวที่ {contextMenu.rowId}
          </div>
          <button
            type="button"
            onClick={() => handleHideRow(contextMenu.rowId)}
            className="flex w-full items-center gap-2.5 px-3 py-2 text-left font-semibold text-[#188038] hover:bg-[#E6F4EA]"
          >
            <EyeOff className="h-4 w-4" />
            Hide row (ซ่อนแถว {contextMenu.rowId})
          </button>
          <button
            type="button"
            disabled
            className="flex w-full cursor-not-allowed items-center gap-2.5 px-3 py-2 text-left text-slate-400"
          >
            <Trash2 className="h-4 w-4" />
            Delete row (ปิดไว้ในบทนี้)
          </button>
        </div>
      )}

      {/* Helpful Takeaway Tip */}
      <aside className="flex items-start gap-3 rounded-2xl border border-[#CEEAD6] bg-[#E6F4EA]/50 p-4 text-sm text-slate-700">
        <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-[#188038]" />
        <div>
          <span className="font-bold text-[#137333]">จำไว้ใช้ในห้องเรียน: </span>
          ใน Google Sheets จริง ถ้าอยากขยายคอลัมน์ให้พอดีกับข้อความยาวที่สุดแบบอัตโนมัติ (Fit to data)
          สามารถ<strong>ดับเบิลคลิกที่เส้นขอบขวาของหัวคอลัมน์</strong>ได้เลย ไม่ต้องกะระยะเอง!
        </div>
      </aside>
    </div>
  );
}
