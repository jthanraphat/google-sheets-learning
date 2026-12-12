import { UserCheck, UserPlus, Pencil, GraduationCap } from 'lucide-react';

export default function StudentProfileBanner({
  profile,
  isProfileComplete,
  onOpenModal,
}) {
  if (!isProfileComplete) {
    return (
      <div
        data-testid="student-profile-banner-empty"
        className="mb-6 flex flex-col items-start justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50/90 px-4 py-3.5 shadow-2xs sm:flex-row sm:items-center sm:px-5"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white">
            <UserPlus className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-amber-950">
              ลงทะเบียนข้อมูลผู้เรียนก่อนเริ่มเรียน
            </div>
            <p className="text-xs text-amber-800">
              กรอกรหัสนักศึกษา ชื่อ-นามสกุล ระดับชั้น และสาขาวิชาเพียงครั้งเดียว เพื่อใช้ส่งผลคะแนน Post-Test ให้ครูผู้สอน
            </p>
          </div>
        </div>
        <button
          type="button"
          data-testid="open-profile-modal-btn"
          onClick={onOpenModal}
          className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#188038] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#137333] sm:w-auto sm:text-sm"
        >
          <UserPlus className="h-4 w-4" />
          กรอกข้อมูลผู้เรียน
        </button>
      </div>
    );
  }

  return (
    <div
      data-testid="student-profile-banner-filled"
      className="mb-6 flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#CEEAD6] bg-white px-4 py-3 shadow-2xs sm:flex-row sm:items-center sm:px-5"
    >
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6F4EA] text-[#188038]">
          <UserCheck className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="truncate text-sm font-bold text-slate-900">
              {profile.fullName}
            </span>
            <span className="rounded-md bg-[#E6F4EA] px-2 py-0.5 font-mono text-xs font-bold text-[#137333]">
              {profile.studentId}
            </span>
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
            <GraduationCap className="h-3.5 w-3.5 text-[#188038]" />
            <span>{profile.classLevel}</span>
            <span className="text-slate-300">•</span>
            <span>สาขาวิชา{profile.major}</span>
          </div>
        </div>
      </div>

      <button
        type="button"
        data-testid="edit-profile-modal-btn"
        onClick={onOpenModal}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
      >
        <Pencil className="h-3.5 w-3.5" />
        แก้ไขข้อมูลผู้เรียน
      </button>
    </div>
  );
}
