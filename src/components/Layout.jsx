import { useState } from 'react';
import {
  FileSpreadsheet,
  Home,
  CheckCircle2,
  Lock,
  Menu,
  X,
  RotateCcw,
  Award,
  Sparkles,
  ClipboardCheck,
} from 'lucide-react';
import { UNITS } from '../data/curriculum';
import StudentProfileBanner from './StudentProfileBanner';

export default function Layout({
  activePage,
  onNavigate,
  stats,
  profile,
  isProfileComplete,
  onOpenProfileModal,
  postTestSummary,
  onResetAll,
  children,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSelectPage = (pageId) => {
    onNavigate(pageId);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getUnitStatus = (unitId) => {
    return stats.units?.[unitId] || { done: false, count: 0, total: 3 };
  };

  const activeUnitObj = UNITS.find((u) => u.id === activePage);
  const mobileSubtitle =
    activePage === 'posttest'
      ? 'แบบทดสอบหลังเรียน (Post-Test)'
      : activeUnitObj
      ? `หน่วยที่ ${activeUnitObj.number}: ${activeUnitObj.title}`
      : 'หน้าแรก & ปูพื้นฐาน';

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col bg-white">
      {/* Brand Header */}
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
        <button
          type="button"
          onClick={() => handleSelectPage('home')}
          className="flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#188038] text-white shadow-sm">
            <FileSpreadsheet className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold leading-tight text-slate-900">
              Google Sheets
            </div>
            <div className="text-xs font-medium text-[#188038]">
              สื่อการสอนระดับ ปวช.
            </div>
          </div>
        </button>
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
          aria-label="ปิดเมนู"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Mini Progress Summary */}
      <div className="border-b border-slate-100 px-4 py-4">
        <div className="rounded-xl border border-[#CEEAD6] bg-[#E6F4EA]/70 p-3.5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#137333]">
            <span className="flex items-center gap-1.5">
              <Award className="h-4 w-4" />
              ความคืบหน้าทั้งหมด
            </span>
            <span>{stats.overallPercent}%</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/90">
            <div
              className="h-full rounded-full bg-[#188038] transition-all duration-500"
              style={{ width: `${stats.overallPercent}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-slate-600">
            ทำภารกิจสำเร็จแล้ว{' '}
            <span className="font-bold text-[#188038]">
              {stats.completedMissions}/{stats.totalMissions}
            </span>{' '}
            ข้อ ({stats.completedUnits}/{stats.availableUnits} หน่วย)
          </p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="เมนูบทเรียน">
        <div className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          เริ่มต้นเรียนรู้
        </div>
        <button
          type="button"
          onClick={() => handleSelectPage('home')}
          className={`mb-4 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition-colors ${
            activePage === 'home'
              ? 'bg-[#E6F4EA] font-semibold text-[#188038]'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Home className="h-5 w-5 shrink-0" />
          <div className="min-w-0 flex-1">
            <div>หน้าแรก &amp; ปูพื้นฐาน</div>
            <div className="text-[11px] font-normal text-slate-500">
              Home &amp; Getting Started
            </div>
          </div>
        </button>

        <div className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          บทเรียนทั้ง 7 หน่วย
        </div>
        <div className="space-y-1">
          {UNITS.map((unit) => {
            const isAvailable = unit.status === 'available';
            const isActive = activePage === unit.id;
            const unitStat = getUnitStatus(unit.id);

            if (!isAvailable) {
              return (
                <div
                  key={unit.id}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-slate-400"
                  title="กำลังพัฒนาในเฟสถัดไป"
                >
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-semibold text-slate-400">
                    {unit.number}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-medium text-slate-500">
                      หน่วยที่ {unit.number}: {unit.title}
                    </div>
                    <div className="mt-0.5 inline-flex items-center gap-1 text-[10px] text-slate-400">
                      <Lock className="h-3 w-3" />
                      กำลังพัฒนาในเฟสถัดไป
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <button
                key={unit.id}
                type="button"
                onClick={() => handleSelectPage(unit.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                  isActive
                    ? 'bg-[#E6F4EA] text-[#188038] ring-1 ring-[#CEEAD6]'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                    unitStat.done
                      ? 'bg-[#188038] text-white'
                      : isActive
                      ? 'bg-[#188038]/15 text-[#188038]'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {unitStat.done ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    unit.number
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-semibold sm:text-sm">
                    หน่วยที่ {unit.number}: {unit.title}
                  </div>
                  <div className="mt-0.5 flex items-center justify-between text-[11px] text-slate-500">
                    <span className="truncate">{unit.engTitle}</span>
                    <span
                      className={`ml-2 shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                        unitStat.done
                          ? 'bg-[#188038] text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {unitStat.done ? 'ผ่านแล้ว' : `${unitStat.count}/${unitStat.total}`}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Post-Test Section */}
        <div className="mt-5 mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          วัดผลและส่งคะแนน
        </div>
        <button
          type="button"
          data-testid="nav-posttest-btn"
          onClick={() => handleSelectPage('posttest')}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors ${
            activePage === 'posttest'
              ? 'bg-[#E6F4EA] text-[#188038] ring-1 ring-[#CEEAD6]'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
              postTestSummary
                ? 'bg-[#188038] text-white'
                : activePage === 'posttest'
                ? 'bg-[#188038] text-white'
                : 'bg-[#E6F4EA] text-[#188038]'
            }`}
          >
            <ClipboardCheck className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-bold">
              แบบทดสอบหลังเรียน
            </div>
            <div className="mt-0.5 flex items-center justify-between text-[11px] text-slate-500">
              <span className="truncate">Post-Test &amp; ส่งผลครู</span>
              <span
                className={`ml-2 shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  postTestSummary
                    ? 'bg-[#188038] text-white'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {postTestSummary
                  ? `${postTestSummary.score}/${postTestSummary.total}`
                  : '15 ข้อ'}
              </span>
            </div>
          </div>
        </button>
      </nav>

      {/* Footer / Reset Progress */}
      <div className="border-t border-slate-200 p-4">
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-500 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            ล้างประวัติการเรียนทั้งหมด
          </button>
        ) : (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-center">
            <p className="text-xs font-medium text-amber-900">
              ยืนยันการรีเซ็ตภารกิจทั้งหมด?
            </p>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="flex-1 rounded-md bg-amber-600 px-2 py-1.5 text-xs font-semibold text-white hover:bg-amber-700"
              >
                รีเซ็ตเลย
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="flex-1 rounded-md border border-slate-200 bg-white px-2 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
              >
                ยกเลิก
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      {/* Mobile Sticky Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 active:bg-slate-100"
            aria-label="เปิดเมนูบทเรียน"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex min-w-0 items-center gap-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#188038] text-white">
              <FileSpreadsheet className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-bold leading-tight text-slate-900">
                Google Sheets ปวช.
              </div>
              <div className="truncate text-[11px] text-slate-500">
                {mobileSubtitle}
              </div>
            </div>
          </div>
        </div>
        <div className="ml-2 flex shrink-0 items-center gap-1.5 rounded-full bg-[#E6F4EA] px-3 py-1 text-xs font-bold text-[#188038]">
          <Sparkles className="h-3.5 w-3.5" />
          {stats.overallPercent}%
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px]"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 w-80 max-w-[85vw] shadow-2xl">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Desktop Layout */}
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <aside className="hidden w-72 shrink-0 border-r border-slate-200 bg-white lg:sticky lg:top-0 lg:block lg:h-screen">
          {renderSidebarContent()}
        </aside>

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          <div className="mx-auto max-w-5xl">
            <StudentProfileBanner
              profile={profile}
              isProfileComplete={isProfileComplete}
              onOpenModal={onOpenProfileModal}
            />
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
