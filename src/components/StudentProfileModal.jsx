import { useState, useEffect, useMemo } from 'react';
import {
  X,
  UserCheck,
  Search,
  CheckCircle2,
  AlertCircle,
  GraduationCap,
  Building2,
  UserPlus,
  ArrowLeft,
  Save,
} from 'lucide-react';
import studentsList from '../data/students.json';
import { PRESET_DEPARTMENTS, PRESET_CLASS_LEVELS } from '../hooks/useStudentProfile';

const CUSTOM_DEPT_VALUE = '__custom__';

// Build O(1) lookup Map once from students.json
const STUDENTS_BY_ID = new Map(
  studentsList.map((student) => [String(student.studentId).trim(), student])
);

export default function StudentProfileModal({
  isOpen,
  initialProfile,
  noticeMessage,
  submitButtonLabel,
  onSave,
  onClose,
}) {
  const [mode, setMode] = useState('lookup'); // 'lookup' | 'manual'
  const [lookupId, setLookupId] = useState('');
  const [lookupClassLevel, setLookupClassLevel] = useState('ปวช.1');
  const [lookupAttempted, setLookupAttempted] = useState(false);

  // Manual registration fields (for mid-term transfer students)
  const [manualStudentId, setManualStudentId] = useState('');
  const [manualFullName, setManualFullName] = useState('');
  const [manualClassLevel, setManualClassLevel] = useState('ปวช.1');
  const [manualDeptSelect, setManualDeptSelect] = useState(PRESET_DEPARTMENTS[0]);
  const [manualCustomDept, setManualCustomDept] = useState('');
  const [manualError, setManualError] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    const existingId = (initialProfile?.studentId || '').trim();
    const existingDept = (initialProfile?.department || initialProfile?.major || '').trim();
    const existingClass = (initialProfile?.classLevel || 'ปวช.1').trim();
    const existingInRoster = Boolean(existingId && STUDENTS_BY_ID.has(existingId));

    setLookupId(existingId);
    setLookupClassLevel(existingClass || 'ปวช.1');
    setLookupAttempted(false);

    setManualStudentId(existingId);
    setManualFullName(initialProfile?.fullName || '');
    setManualClassLevel(existingClass || 'ปวช.1');
    setManualError('');

    if (!existingDept) {
      setManualDeptSelect(PRESET_DEPARTMENTS[0]);
      setManualCustomDept('');
    } else if (PRESET_DEPARTMENTS.includes(existingDept)) {
      setManualDeptSelect(existingDept);
      setManualCustomDept('');
    } else {
      setManualDeptSelect(CUSTOM_DEPT_VALUE);
      setManualCustomDept(existingDept);
    }

    // Open in manual mode only if the user previously registered manually with an ID not in roster
    if (
      initialProfile?.registrationMode === 'manual' &&
      existingId &&
      !existingInRoster
    ) {
      setMode('manual');
    } else {
      setMode('lookup');
    }
  }, [isOpen, initialProfile]);

  const cleanedLookupId = lookupId.replace(/\D/g, '');
  const matchedStudent = useMemo(
    () => (cleanedLookupId ? STUDENTS_BY_ID.get(cleanedLookupId) || null : null),
    [cleanedLookupId]
  );

  const showNotFoundAlert =
    !matchedStudent &&
    (cleanedLookupId.length === 11 || (lookupAttempted && cleanedLookupId.length > 0));

  if (!isOpen) return null;

  const handleLookupInputChange = (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 11);
    setLookupId(digitsOnly);
    setLookupAttempted(false);
  };

  const handleConfirmAutoLookup = (e) => {
    e.preventDefault();
    if (!matchedStudent) {
      setLookupAttempted(true);
      return;
    }
    onSave({
      studentId: matchedStudent.studentId,
      fullName: matchedStudent.fullName,
      classLevel: lookupClassLevel.trim() || 'ปวช.1',
      department: matchedStudent.department,
      major: matchedStudent.department,
      registrationMode: 'auto',
    });
  };

  const handleSwitchToManual = () => {
    setManualStudentId(cleanedLookupId || manualStudentId);
    setManualError('');
    setMode('manual');
  };

  const handleSubmitManual = (e) => {
    e.preventDefault();
    const finalDept =
      manualDeptSelect === CUSTOM_DEPT_VALUE
        ? manualCustomDept.trim()
        : manualDeptSelect;

    if (!manualStudentId.trim()) {
      setManualError('กรุณากรอกรหัสนักศึกษา');
      return;
    }
    if (!manualFullName.trim()) {
      setManualError('กรุณากรอกชื่อ-นามสกุล');
      return;
    }
    if (!manualClassLevel.trim()) {
      setManualError('กรุณาระบุระดับชั้น / กลุ่มเรียน (เช่น ปวช.1)');
      return;
    }
    if (!finalDept) {
      setManualError('กรุณาเลือกหรือระบุแผนกวิชา / สาขาวิชา');
      return;
    }

    onSave({
      studentId: manualStudentId.trim(),
      fullName: manualFullName.trim(),
      classLevel: manualClassLevel.trim(),
      department: finalDept,
      major: finalDept,
      registrationMode: 'manual',
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="ลงทะเบียนข้อมูลผู้เรียน"
        className="animate-pop-in max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E6F4EA] text-[#188038]">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {mode === 'lookup'
                  ? 'ลงทะเบียนผู้เรียนก่อนเริ่มเรียน'
                  : 'ลงทะเบียนผู้เรียนด้วยตนเอง'}
              </h2>
              <p className="text-xs text-slate-500">
                {mode === 'lookup'
                  ? `พิมพ์รหัสนักศึกษา 11 หลัก เพื่อค้นหาชื่ออัตโนมัติ (มีรายชื่อ ${studentsList.length} คนในระบบ)`
                  : 'สำหรับนักเรียนย้ายเข้าใหม่กลางเทอม หรือกรณีไม่พบชื่อในระบบ'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="ปิดหน้าต่างข้อมูลผู้เรียน"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Optional Notice (e.g. triggered before submitting Post-Test) */}
        {noticeMessage && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-medium text-amber-900">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <span>{noticeMessage}</span>
          </div>
        )}

        {/* MODE 1: AUTO-LOOKUP BY 11-DIGIT STUDENT ID */}
        {mode === 'lookup' ? (
          <form onSubmit={handleConfirmAutoLookup} className="mt-5 space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="lookup-student-id"
                  className="block text-sm font-bold text-slate-800"
                >
                  รหัสนักศึกษา (11 หลัก) <span className="text-rose-500">*</span>
                </label>
                <span
                  className={`font-mono text-xs font-bold ${
                    cleanedLookupId.length === 11
                      ? matchedStudent
                        ? 'text-[#188038]'
                        : 'text-rose-600'
                      : 'text-slate-400'
                  }`}
                >
                  {cleanedLookupId.length}/11 หลัก
                </span>
              </div>

              <div className="relative mt-2">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  id="lookup-student-id"
                  data-testid="lookup-student-id-input"
                  type="text"
                  inputMode="numeric"
                  autoFocus
                  maxLength={11}
                  value={lookupId}
                  onChange={handleLookupInputChange}
                  placeholder="กรอกตัวเลข 11 หลัก เช่น 67201030003"
                  className={`w-full rounded-2xl border py-3.5 pl-11 pr-4 font-mono text-base font-bold tracking-wider transition-all focus:outline-none ${
                    matchedStudent
                      ? 'border-[#188038] bg-[#E6F4EA]/30 text-[#137333] ring-2 ring-[#188038]/20'
                      : showNotFoundAlert
                      ? 'border-rose-400 bg-rose-50/40 text-rose-900 ring-2 ring-rose-200'
                      : 'border-slate-300 bg-white text-slate-900 focus:border-[#188038] focus:ring-2 focus:ring-[#188038]/20'
                  }`}
                />
              </div>
              <p className="mt-1.5 text-[11px] text-slate-500">
                พิมพ์เฉพาะตัวเลข 11 หลัก ระบบจะค้นหาชื่อและแผนกวิชาให้อัตโนมัติทันที
              </p>
            </div>

            {/* MATCH FOUND: Green Identity Confirmation Box */}
            {matchedStudent && (
              <div
                data-testid="lookup-match-card"
                className="animate-pop-in rounded-2xl border-2 border-[#188038] bg-[#E6F4EA] p-4 shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#188038] text-white">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-[#137333]">
                      ยืนยันตัวตนสำเร็จ — พบข้อมูลในรายชื่อภาคเรียนปัจจุบัน
                    </div>
                    <div
                      data-testid="lookup-match-name"
                      className="mt-1 text-lg font-extrabold text-slate-900"
                    >
                      {matchedStudent.fullName}
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                      <span
                        data-testid="lookup-match-department"
                        className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 font-bold text-[#137333] ring-1 ring-[#CEEAD6]"
                      >
                        <Building2 className="h-3.5 w-3.5" />
                        แผนกวิชา{matchedStudent.department}
                      </span>
                      <span className="rounded-lg bg-white/80 px-2.5 py-1 font-mono font-semibold text-slate-700">
                        รหัส {matchedStudent.studentId}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quick 1-Tap Class Level selector */}
                <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-[#CEEAD6] pt-3">
                  <span className="text-xs font-bold text-[#137333]">ระดับชั้น:</span>
                  {PRESET_CLASS_LEVELS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setLookupClassLevel(lvl)}
                      className={`rounded-lg px-3 py-1 text-xs font-bold transition-colors ${
                        lookupClassLevel === lvl
                          ? 'bg-[#188038] text-white shadow-2xs'
                          : 'bg-white text-slate-700 ring-1 ring-[#CEEAD6] hover:bg-[#E6F4EA]'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* NOT FOUND: Red Warning Box + Manual Registration Button */}
            {showNotFoundAlert && (
              <div
                data-testid="lookup-not-found"
                role="alert"
                className="animate-pop-in rounded-2xl border border-rose-300 bg-rose-50 p-4"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                  <div className="flex-1">
                    <div className="text-sm font-bold text-rose-800">
                      ไม่พบรหัสนักศึกษานี้ในรายชื่อภาคเรียนปัจจุบัน กรุณาตรวจสอบตัวเลขอีกครั้ง
                    </div>
                    <p className="mt-1 text-xs text-rose-700">
                      หากตรวจสอบรหัสถูกต้องแล้ว หรือเป็นนักเรียนที่ย้ายเข้าใหม่กลางเทอม สามารถกดปุ่มด้านล่างเพื่อกรอกชื่อด้วยตนเองได้ครับ
                    </p>
                    <button
                      type="button"
                      data-testid="switch-manual-register-btn"
                      onClick={handleSwitchToManual}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-rose-300 bg-white px-3.5 py-2 text-xs font-bold text-rose-700 shadow-2xs transition-colors hover:bg-rose-100"
                    >
                      <UserPlus className="h-4 w-4" />
                      ลงทะเบียนด้วยตนเอง
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Helper link for manual mode even before typing 11 digits */}
            {!matchedStudent && !showNotFoundAlert && (
              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
                <span>ย้ายเข้าใหม่กลางเทอมหรือยังไม่มีรหัสในรายชื่อ?</span>
                <button
                  type="button"
                  onClick={handleSwitchToManual}
                  className="font-bold text-[#188038] underline decoration-[#188038]/40 underline-offset-2 hover:text-[#137333]"
                >
                  ลงทะเบียนด้วยตนเอง
                </button>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col-reverse gap-2.5 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                ไว้ทีหลัง
              </button>
              <button
                type="submit"
                data-testid="profile-confirm-btn"
                disabled={!matchedStudent}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#188038] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#137333] disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                <UserCheck className="h-4 w-4" />
                {submitButtonLabel || 'ยืนยันข้อมูลและเริ่มเรียน'}
              </button>
            </div>
          </form>
        ) : (
          /* MODE 2: MANUAL REGISTRATION FORM (Mid-term transfer students) */
          <form onSubmit={handleSubmitManual} className="mt-5 space-y-4">
            <button
              type="button"
              onClick={() => setMode('lookup')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#188038] hover:text-[#137333]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              กลับไปค้นหาด้วยรหัสนักศึกษา 11 หลัก
            </button>

            <div>
              <label
                htmlFor="profile-student-id"
                className="block text-xs font-bold text-slate-700 sm:text-sm"
              >
                1. รหัสนักศึกษา (Student ID) <span className="text-rose-500">*</span>
              </label>
              <input
                id="profile-student-id"
                data-testid="profile-student-id-input"
                type="text"
                value={manualStudentId}
                onChange={(e) => {
                  setManualStudentId(e.target.value);
                  setManualError('');
                }}
                placeholder="เช่น 67201030099"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 focus:border-[#188038] focus:outline-none focus:ring-2 focus:ring-[#188038]/20"
              />
            </div>

            <div>
              <label
                htmlFor="profile-full-name"
                className="block text-xs font-bold text-slate-700 sm:text-sm"
              >
                2. ชื่อ-นามสกุล (Full Name) <span className="text-rose-500">*</span>
              </label>
              <input
                id="profile-full-name"
                data-testid="profile-full-name-input"
                type="text"
                value={manualFullName}
                onChange={(e) => {
                  setManualFullName(e.target.value);
                  setManualError('');
                }}
                placeholder="เช่น นายสมชาย ใจดี"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#188038] focus:outline-none focus:ring-2 focus:ring-[#188038]/20"
              />
            </div>

            <div>
              <label
                htmlFor="profile-class-level"
                className="block text-xs font-bold text-slate-700 sm:text-sm"
              >
                3. ระดับชั้น / กลุ่มเรียน <span className="text-rose-500">*</span>
              </label>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {PRESET_CLASS_LEVELS.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => {
                      setManualClassLevel(lvl);
                      setManualError('');
                    }}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      manualClassLevel === lvl
                        ? 'border-[#188038] bg-[#E6F4EA] text-[#137333]'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
              <input
                id="profile-class-level"
                data-testid="profile-class-level-input"
                type="text"
                value={manualClassLevel}
                onChange={(e) => {
                  setManualClassLevel(e.target.value);
                  setManualError('');
                }}
                placeholder="เช่น ปวช.1, ปวช.2"
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#188038] focus:outline-none focus:ring-2 focus:ring-[#188038]/20"
              />
            </div>

            <div>
              <label
                htmlFor="profile-major-select"
                className="block text-xs font-bold text-slate-700 sm:text-sm"
              >
                4. แผนกวิชา / สาขาวิชา <span className="text-rose-500">*</span>
              </label>
              <select
                id="profile-major-select"
                data-testid="profile-major-select"
                value={manualDeptSelect}
                onChange={(e) => {
                  setManualDeptSelect(e.target.value);
                  setManualError('');
                }}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-[#188038] focus:outline-none focus:ring-2 focus:ring-[#188038]/20"
              >
                {PRESET_DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
                <option value={CUSTOM_DEPT_VALUE}>อื่นๆ (พิมพ์ระบุแผนกวิชาเอง)</option>
              </select>

              {manualDeptSelect === CUSTOM_DEPT_VALUE && (
                <input
                  type="text"
                  data-testid="profile-major-custom-input"
                  value={manualCustomDept}
                  onChange={(e) => {
                    setManualCustomDept(e.target.value);
                    setManualError('');
                  }}
                  placeholder="พิมพ์ชื่อแผนกวิชาของคุณ"
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#188038] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#188038]/20"
                />
              )}
            </div>

            {manualError && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{manualError}</span>
              </div>
            )}

            <div className="flex flex-col-reverse gap-2.5 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                ไว้ทีหลัง
              </button>
              <button
                type="submit"
                data-testid="profile-save-btn"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#188038] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#137333]"
              >
                <Save className="h-4 w-4" />
                {submitButtonLabel || 'ยืนยันข้อมูลและเริ่มเรียน'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
