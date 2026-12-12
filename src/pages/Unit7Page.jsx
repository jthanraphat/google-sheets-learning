import { useState, useRef, useEffect } from 'react';
import {
  FileSpreadsheet,
  Cloud,
  Share2,
  Globe,
  Lock,
  MessageSquarePlus,
  Download,
  FileText,
  FileCode2,
  Check,
  BookOpen,
  Plus,
  X,
  Link2,
  Send,
  Lightbulb,
} from 'lucide-react';
import MissionChecklist from '../components/MissionChecklist';

const GROUP_BUDGET = [
  { row: 2, item: 'ค่ากระดาษโปสเตอร์และฟิวเจอร์บอร์ด', owner: 'สมชาย', cost: 180 },
  { row: 3, item: 'ค่าพิมพ์เอกสารรายงานและเข้าเล่ม', owner: 'สุนิสา', cost: 240 },
  { row: 4, item: 'ค่าอุปกรณ์ตกแต่งบอร์ดนำเสนอ', owner: 'กิตติ', cost: 130 },
];

export default function Unit7Page({
  unitProgress,
  allDone,
  onCompleteMission,
  onResetProgress,
  onNavigate,
}) {
  // Share dialog states
  const [shareOpen, setShareOpen] = useState(false);
  const [accessLevel, setAccessLevel] = useState('restricted'); // 'restricted' | 'anyone'
  const [shareRole, setShareRole] = useState('viewer'); // 'viewer' | 'commenter' | 'editor'
  const [shareSaved, setShareSaved] = useState(false);

  // Comment states
  const [commentOpen, setCommentOpen] = useState(false);
  const [commentDraft, setCommentDraft] = useState('');
  const [comments, setComments] = useState([]);

  // Download menu states
  const [downloadMenuOpen, setDownloadMenuOpen] = useState(false);
  const [downloadedFile, setDownloadedFile] = useState(null);

  const [toastMsg, setToastMsg] = useState('');
  const toastTimerRef = useRef(null);

  const showToast = (msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 3400);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Mission 1: Share with Anyone with the link
  const handleSaveShare = () => {
    if (accessLevel !== 'anyone') {
      showToast('อย่าลืมเปลี่ยนสิทธิ์จาก "จำกัด (Restricted)" เป็น "ทุกคนที่มีลิงก์ (Anyone with the link)" ก่อนกดบันทึกนะครับ!');
      return;
    }
    setShareSaved(true);
    setShareOpen(false);
    if (!unitProgress.shareAccess) {
      onCompleteMission('unit7', 'shareAccess');
      showToast(
        `สำเร็จข้อ 1! เปิดแชร์แบบ Anyone with the link (${
          shareRole === 'viewer'
            ? 'Viewer'
            : shareRole === 'commenter'
            ? 'Commenter'
            : 'Editor'
        }) และคัดลอกลิงก์แล้ว`
      );
    } else {
      showToast('อัปเดตสิทธิ์การแชร์เรียบร้อยแล้ว');
    }
  };

  // Mission 2: Add a comment on cell C5
  const handleAddComment = (e) => {
    e.preventDefault();
    const text = commentDraft.trim();
    if (!text) return;
    setComments((prev) => [
      ...prev,
      {
        id: Date.now(),
        author: 'นักเรียน ปวช. (คุณ)',
        time: 'เมื่อสักครู่',
        text,
      },
    ]);
    setCommentDraft('');
    setCommentOpen(false);
    if (!unitProgress.addComment) {
      onCompleteMission('unit7', 'addComment');
      showToast('สำเร็จข้อ 2! แนบความคิดเห็น (Comment) บนเซลล์ C5 เรียบร้อยแล้ว');
    }
  };

  // Mission 3: Export / Download file
  const handleDownload = (formatName, ext) => {
    setDownloadMenuOpen(false);
    const filename = `รายงานกลุ่ม_ปวช1.${ext}`;
    setDownloadedFile({ filename, formatName });
    if (!unitProgress.exportFile) {
      onCompleteMission('unit7', 'exportFile');
      showToast(`สำเร็จข้อ 3! ส่งออกไฟล์ "${filename}" เรียบร้อยแล้ว`);
    } else {
      showToast(`ดาวน์โหลดจำลองไฟล์ "${filename}" เรียบร้อย`);
    }
  };

  const handleResetSandbox = () => {
    setShareOpen(false);
    setAccessLevel('restricted');
    setShareRole('viewer');
    setShareSaved(false);
    setCommentOpen(false);
    setCommentDraft('');
    setComments([]);
    setDownloadMenuOpen(false);
    setDownloadedFile(null);
    onResetProgress('unit7');
    showToast('รีเซ็ตสนามฝึกหน่วยที่ 7 เรียบร้อย');
  };

  const missions = [
    {
      id: 'shareAccess',
      title: 'เปิดแชร์ลิงก์ให้ครูและเพื่อน (Share)',
      hint: 'กดปุ่ม "Share (แชร์)" เปลี่ยนเป็น "Anyone with the link" เลือกสิทธิ์แล้วกดคัดลอกลิงก์',
      done: unitProgress.shareAccess,
    },
    {
      id: 'addComment',
      title: 'แนบความคิดเห็นบนเซลล์ (Insert > Comment)',
      hint: 'กดปุ่ม "เพิ่ม Comment" พิมพ์ข้อความถึงเพื่อนในกลุ่ม (หรือกดข้อความตัวอย่าง) แล้วส่ง',
      done: unitProgress.addComment,
    },
    {
      id: 'exportFile',
      title: 'ส่งออกไฟล์เป็น PDF หรือ Excel (File > Download)',
      hint: 'กดปุ่ม "File > Download" แล้วเลือกดาวน์โหลดเป็น PDF (.pdf) หรือ Excel (.xlsx)',
      done: unitProgress.exportFile,
    },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Unit Header */}
      <header className="rounded-3xl border border-[#CEEAD6] bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#188038]">
          <span className="rounded-full bg-[#E6F4EA] px-3 py-1">หน่วยที่ 7 (หน่วยสุดท้าย)</span>
          <span className="text-slate-400">•</span>
          <span>Share, Collaborate &amp; Export</span>
        </div>
        <h1 className="mt-2.5 text-2xl font-bold text-slate-900 sm:text-3xl">
          การแชร์และการส่งออกไฟล์ (Share &amp; Export)
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          ทำตารางเสร็จแล้วจะส่งงานให้ครูหรือชวนเพื่อนมาช่วยทำต่อยังไงไม่ให้ติดปัญหา &ldquo;ขอสิทธิ์เข้าถึง&rdquo;?
          หน่วยนี้จะฝึกตั้งค่า <strong>Share (แชร์ลิงก์)</strong>, การคุยงานผ่าน <strong>Comment</strong>{' '}
          และการดาวน์โหลดผ่าน <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">File &gt; Download</code>
        </p>

        {/* Concept Cards */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#188038]">
              <Share2 className="h-4 w-4" />
              Viewer vs Editor
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              ส่งงานให้ครูตรวจควรเลือก <strong>Viewer (อ่านอย่างเดียว)</strong> หรือ Commenter
              ส่วนงานกลุ่มให้เพื่อนช่วยพิมพ์เลือก <strong>Editor (แก้ไขได้)</strong>
            </p>
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#188038]">
              <MessageSquarePlus className="h-4 w-4" />
              Insert &gt; Comment
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              ฝากโน้ตคุยกับเพื่อนบนเซลล์เฉพาะจุดได้โดยไม่ไปทับข้อมูลจริง สังเกตมุมขวาบนเซลล์จะมีสามเหลี่ยมสีเหลือง
            </p>
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#188038]">
              <Download className="h-4 w-4" />
              File &gt; Download
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              เลือก <strong>.pdf</strong> เมื่อต้องส่งพิมพ์/ส่งรายงานหน้าไม่เพี้ยน และเลือก{' '}
              <strong>.xlsx</strong> เมื่อต้องเปิดแก้ไขต่อใน Microsoft Excel
            </p>
          </div>
        </div>
      </header>

      {/* Mission Checklist */}
      <MissionChecklist
        unitTitle="หน่วยที่ 7"
        missions={missions}
        allDone={allDone}
        onResetSandbox={handleResetSandbox}
        nextActionLabel="ทำแบบทดสอบหลังเรียน (Post-Test)"
        onNextAction={() => onNavigate('posttest')}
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
      <section className="overflow-visible rounded-2xl border border-slate-300 bg-white shadow-md">
        {/* Authentic Header with Share Button & File > Download */}
        <div className="rounded-t-2xl border-b border-slate-200 bg-[#F9FBFD] px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#188038] text-white">
                <FileSpreadsheet className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-900">
                    รายงานกลุ่ม_ปวช1_พร้อมส่งครู
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                    <Cloud className="h-4 w-4 text-[#188038]" />
                  </span>
                </div>
                <div className="mt-0.5 flex flex-wrap items-center gap-3 text-xs text-slate-600">
                  <span className="rounded bg-[#E6F4EA] px-1.5 font-bold text-[#188038]">
                    File &gt; Download
                  </span>
                  <span>Edit</span>
                  <span>View</span>
                  <span className="rounded bg-[#E6F4EA] px-1.5 font-bold text-[#188038]">
                    Insert &gt; Comment
                  </span>
                </div>
              </div>
            </div>

            {/* Authentic Top-Right Share Pill */}
            <button
              type="button"
              data-testid="unit7-open-share-btn"
              onClick={() => setShareOpen(true)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold shadow-xs transition-all active:scale-[0.98] sm:text-sm ${
                shareSaved
                  ? 'bg-[#188038] text-white hover:bg-[#137333]'
                  : 'bg-[#C2E7FF] text-[#001D35] hover:bg-[#a8dcff]'
              }`}
            >
              {shareSaved ? (
                <Globe className="h-4 w-4" />
              ) : (
                <Lock className="h-4 w-4" />
              )}
              {shareSaved ? 'Share (เปิดลิงก์แล้ว)' : 'Share (แชร์ไฟล์)'}
            </button>
          </div>

          {/* Action Toolbar */}
          <div className="mt-3 flex flex-wrap items-center gap-2.5 rounded-xl border border-slate-200 bg-[#EDF2FA] p-2.5">
            <button
              type="button"
              onClick={() => setShareOpen(true)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold shadow-xs transition-all active:scale-[0.98] sm:text-sm ${
                shareSaved
                  ? 'border border-[#188038] bg-[#E6F4EA] text-[#137333]'
                  : 'bg-[#188038] text-white hover:bg-[#137333]'
              }`}
            >
              <Share2 className="h-4 w-4" />
              ตั้งค่าแชร์ (Share)
            </button>

            <button
              type="button"
              data-testid="unit7-open-comment-btn"
              onClick={() => setCommentOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold shadow-xs transition-all active:scale-[0.98] sm:text-sm ${
                comments.length > 0
                  ? 'border border-[#188038] bg-[#E6F4EA] text-[#137333]'
                  : 'border border-slate-300 bg-white text-slate-800 hover:border-[#188038] hover:bg-[#E6F4EA]/60'
              }`}
            >
              <MessageSquarePlus className="h-4 w-4 text-[#188038]" />
              เพิ่ม Comment บนเซลล์ C5
            </button>

            {/* File > Download Dropdown */}
            <div className="relative">
              <button
                type="button"
                data-testid="unit7-open-download-btn"
                onClick={() => setDownloadMenuOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold shadow-xs transition-all active:scale-[0.98] sm:text-sm ${
                  downloadedFile
                    ? 'border border-[#188038] bg-[#E6F4EA] text-[#137333]'
                    : 'border border-slate-300 bg-white text-slate-800 hover:border-[#188038] hover:bg-[#E6F4EA]/60'
                }`}
              >
                <Download className="h-4 w-4 text-[#188038]" />
                File &gt; Download (ส่งออกไฟล์)
              </button>

              {downloadMenuOpen && (
                <div className="absolute left-0 top-full z-30 mt-1.5 w-64 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                  <div className="border-b border-slate-100 px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    เลือกรูปแบบไฟล์ที่ต้องการดาวน์โหลด
                  </div>
                  <div className="mt-1 space-y-1">
                    <button
                      type="button"
                      data-testid="unit7-download-pdf"
                      onClick={() => handleDownload('PDF Document', 'pdf')}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-semibold text-slate-800 hover:bg-[#E6F4EA]"
                    >
                      <FileText className="h-4 w-4 text-rose-600" />
                      <div>
                        <div>PDF Document (.pdf)</div>
                        <div className="text-[10px] font-normal text-slate-500">
                          ส่งรายงานให้ครู / สั่งพิมพ์หน้าไม่เพี้ยน
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      data-testid="unit7-download-xlsx"
                      onClick={() => handleDownload('Microsoft Excel', 'xlsx')}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-semibold text-slate-800 hover:bg-[#E6F4EA]"
                    >
                      <FileSpreadsheet className="h-4 w-4 text-[#188038]" />
                      <div>
                        <div>Microsoft Excel (.xlsx)</div>
                        <div className="text-[10px] font-normal text-slate-500">
                          เปิดแก้ไขสูตรต่อในโปรแกรม Excel
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDownload('CSV', 'csv')}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-semibold text-slate-800 hover:bg-[#E6F4EA]"
                    >
                      <FileCode2 className="h-4 w-4 text-slate-500" />
                      <div>
                        <div>Comma Separated Values (.csv)</div>
                        <div className="text-[10px] font-normal text-slate-500">
                          ไฟล์ข้อความตารางสำหรับนำเข้าข้อมูล
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Status Chips Row */}
        {(shareSaved || downloadedFile) && (
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-[#E6F4EA]/40 px-4 py-2 text-xs">
            {shareSaved && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-semibold text-[#137333] ring-1 ring-[#CEEAD6]">
                <Link2 className="h-3.5 w-3.5" />
                แชร์แล้ว: Anyone with the link ({shareRole})
              </span>
            )}
            {downloadedFile && (
              <span
                data-testid="unit7-downloaded-badge"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-semibold text-[#137333] ring-1 ring-[#CEEAD6]"
              >
                <Download className="h-3.5 w-3.5" />
                ดาวน์โหลดแล้ว: {downloadedFile.filename}
              </span>
            )}
          </div>
        )}

        {/* Main Workspace: Grid + Comment Panel */}
        <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-12">
          {/* Spreadsheet Table */}
          <div className="min-w-0 overflow-x-auto sheet-scroll rounded-xl border border-slate-200 bg-white lg:col-span-7">
            <table className="w-full min-w-[440px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#F8F9FA] text-xs font-bold text-slate-600 select-none">
                  <th className="w-10 border-b border-r border-slate-300 bg-[#F1F3F4] py-1.5 text-center" />
                  <th className="border-b border-r border-slate-300 py-1.5 text-center">A</th>
                  <th className="w-28 border-b border-r border-slate-300 py-1.5 text-center">B</th>
                  <th className="w-32 border-b border-r border-slate-300 py-1.5 text-center">C</th>
                </tr>
                <tr className="bg-[#E6F4EA]/50 font-bold text-slate-800">
                  <td className="border-b border-r border-slate-300 bg-[#F8F9FA] py-2 text-center text-xs font-bold text-slate-600">
                    1
                  </td>
                  <td className="border-b border-r border-slate-200 px-3 py-2">
                    รายการค่าใช้จ่ายโครงงานกลุ่ม
                  </td>
                  <td className="border-b border-r border-slate-200 px-3 py-2">ผู้รับผิดชอบ</td>
                  <td className="border-b border-r border-slate-200 px-3 py-2 text-right">
                    จำนวนเงิน
                  </td>
                </tr>
              </thead>
              <tbody>
                {GROUP_BUDGET.map((item) => (
                  <tr key={item.row} className="hover:bg-slate-50/70">
                    <td className="border-b border-r border-slate-300 bg-[#F8F9FA] py-2.5 text-center text-xs font-bold text-slate-600">
                      {item.row}
                    </td>
                    <td className="border-b border-r border-slate-200 px-3 py-2.5 text-slate-800">
                      {item.item}
                    </td>
                    <td className="border-b border-r border-slate-200 px-3 py-2.5 text-slate-600">
                      {item.owner}
                    </td>
                    <td className="border-b border-r border-slate-200 px-3 py-2.5 text-right font-mono text-slate-800">
                      {item.cost} ฿
                    </td>
                  </tr>
                ))}

                {/* Row 5: Total cell C5 with Yellow Comment Triangle */}
                <tr className="bg-slate-50 font-bold">
                  <td className="border-b border-r border-slate-300 bg-[#F8F9FA] py-3 text-center text-xs font-bold text-slate-600">
                    5
                  </td>
                  <td
                    colSpan={2}
                    className="border-b border-r border-slate-200 px-3 py-3 text-right text-slate-800"
                  >
                    รวมงบประมาณกลุ่ม (=SUM(C2:C4))
                  </td>
                  <td
                    onClick={() => setCommentOpen(true)}
                    className="relative cursor-pointer border-2 border-[#1A73E8] bg-blue-50/40 px-3 py-3 text-right font-mono font-bold text-[#137333]"
                    title="คลิกเพื่อเพิ่มความคิดเห็นบนเซลล์ C5"
                  >
                    550 ฿
                    {/* Iconic Google Sheets Yellow Comment Corner Triangle */}
                    {comments.length > 0 && (
                      <span
                        data-testid="unit7-comment-triangle"
                        className="absolute top-0 right-0 h-0 w-0 border-t-[12px] border-l-[12px] border-t-amber-400 border-l-transparent"
                        title="มี Comment ในเซลล์นี้"
                      />
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Comment Composer & Thread Panel */}
          <div className="min-w-0 rounded-xl border border-slate-200 bg-slate-50/70 p-4 lg:col-span-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                <MessageSquarePlus className="h-4 w-4 text-[#188038]" />
                ความคิดเห็นบนเซลล์ C5 (Comments)
              </div>
              <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-slate-500 ring-1 ring-slate-200">
                {comments.length} ข้อความ
              </span>
            </div>

            {commentOpen || comments.length === 0 ? (
              <form onSubmit={handleAddComment} className="mt-3 space-y-2.5">
                <textarea
                  data-testid="unit7-comment-input"
                  rows={2}
                  value={commentDraft}
                  onChange={(e) => setCommentDraft(e.target.value)}
                  placeholder="พิมพ์ข้อความฝากถึงเพื่อนในกลุ่ม เช่น @สมชาย ช่วยตรวจยอดรวมด้วยครับ"
                  className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-xs text-slate-800 focus:border-[#188038] focus:outline-none focus:ring-2 focus:ring-[#188038]/20"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setCommentDraft('@สมชาย ช่วยตรวจสอบยอดรวม 550 บาทก่อนส่งครูด้วยนะครับ')
                    }
                    className="rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#188038] ring-1 ring-[#CEEAD6] hover:bg-[#E6F4EA]"
                  >
                    ใช้ข้อความตัวอย่าง
                  </button>
                  <button
                    type="submit"
                    data-testid="unit7-submit-comment-btn"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#188038] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#137333]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    ส่ง Comment
                  </button>
                </div>
              </form>
            ) : null}

            {/* Existing Comments List */}
            {comments.length > 0 && (
              <div className="mt-3 space-y-2">
                {comments.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs"
                  >
                    <div className="flex items-center justify-between font-bold text-slate-800">
                      <span>{c.author}</span>
                      <span className="font-normal text-[10px] text-slate-500">
                        {c.time}
                      </span>
                    </div>
                    <p className="mt-1 text-slate-700">{c.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Sheet Tabs */}
        <div className="flex items-center justify-between rounded-b-2xl border-t border-slate-200 bg-[#F9FBFD] px-4 py-2 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full text-slate-500">
              <Plus className="h-3.5 w-3.5" />
            </span>
            <span className="rounded-t-md border-b-2 border-[#188038] bg-[#E6F4EA] px-3 py-1 font-bold text-[#188038]">
              สรุปงบกลุ่ม
            </span>
          </div>
          <span className="hidden items-center gap-1 text-[11px] text-slate-500 sm:inline-flex">
            <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
            ก่อนส่งลิงก์ให้ครู อย่าลืมเช็กว่าเปิดเป็น Anyone with the link แล้วหรือยัง!
          </span>
        </div>
      </section>

      {/* Authentic Google Sheets Share Modal */}
      {shareOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="ตั้งค่าการแชร์ไฟล์"
            className="animate-pop-in w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                Share &ldquo;รายงานกลุ่ม_ปวช1_พร้อมส่งครู&rdquo;
              </h3>
              <button
                type="button"
                onClick={() => setShareOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="ปิดหน้าต่างแชร์"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <div className="text-xs font-bold text-slate-600">
                  General access (การเข้าถึงทั่วไป)
                </div>
                <div className="mt-2 grid gap-2">
                  <button
                    type="button"
                    onClick={() => setAccessLevel('restricted')}
                    className={`flex items-start gap-3 rounded-xl border p-3 text-left text-xs transition-all ${
                      accessLevel === 'restricted'
                        ? 'border-slate-400 bg-slate-100'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <Lock className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                    <div>
                      <div className="font-bold text-slate-800">
                        Restricted (จำกัด)
                      </div>
                      <div className="text-slate-500">
                        เฉพาะคนที่เพิ่มอีเมลเท่านั้น (ครูจะเปิดลิงก์ไม่ได้ถ้าไม่ได้เชิญ)
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    data-testid="unit7-access-anyone-btn"
                    onClick={() => setAccessLevel('anyone')}
                    className={`flex items-start gap-3 rounded-xl border p-3 text-left text-xs transition-all ${
                      accessLevel === 'anyone'
                        ? 'border-[#188038] bg-[#E6F4EA]'
                        : 'border-slate-200 bg-white hover:bg-[#E6F4EA]/40'
                    }`}
                  >
                    <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#188038]" />
                    <div>
                      <div className="font-bold text-[#137333]">
                        Anyone with the link (ทุกคนที่มีลิงก์)
                      </div>
                      <div className="text-slate-600">
                        ใครก็ตามที่ได้รับลิงก์นี้สามารถเปิดดูไฟล์ได้ทันที
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {accessLevel === 'anyone' && (
                <div>
                  <label
                    htmlFor="unit7-role-select"
                    className="block text-xs font-bold text-slate-600"
                  >
                    เลือกระดับสิทธิ์ (Role):
                  </label>
                  <select
                    id="unit7-role-select"
                    data-testid="unit7-role-select"
                    value={shareRole}
                    onChange={(e) => setShareRole(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-[#188038] focus:outline-none"
                  >
                    <option value="viewer">Viewer — ผู้มีสิทธิ์อ่าน (เหมาะสำหรับส่งงานครู)</option>
                    <option value="commenter">Commenter — แสดงความคิดเห็นได้</option>
                    <option value="editor">Editor — ผู้แก้ไข (เหมาะสำหรับงานกลุ่ม)</option>
                  </select>
                </div>
              )}
            </div>

            <div className="mt-5 flex items-center justify-end gap-2 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setShareOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                data-testid="unit7-save-share-btn"
                onClick={handleSaveShare}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#188038] px-4 py-2 text-xs font-bold text-white hover:bg-[#137333]"
              >
                <Link2 className="h-3.5 w-3.5" />
                คัดลอกลิงก์ &amp; บันทึก (Copy link)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Takeaway Tip */}
      <aside className="flex items-start gap-3 rounded-2xl border border-[#CEEAD6] bg-[#E6F4EA]/50 p-4 text-sm text-slate-700">
        <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-[#188038]" />
        <div>
          <span className="font-bold text-[#137333]">ข้อผิดพลาดยอดฮิตตอนส่งงานใน Google Classroom: </span>
          นักเรียนหลายคนกด Copy URL จากช่อง Address Bar ด้านบนไปส่งครูทันทีโดยลืมตั้งค่า{' '}
          <code className="rounded bg-white px-1 py-0.5 font-mono text-xs">Share &gt; Anyone with the link</code>{' '}
          ทำให้ครูเปิดดูไม่ได้ อย่าลืมตรวจสอบสิทธิ์การแชร์ทุกครั้งก่อนส่งนะครับ!
        </div>
      </aside>
    </div>
  );
}
