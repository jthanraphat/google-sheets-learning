import { useState, useEffect } from 'react';
import { X, UserCheck, Save, GraduationCap, AlertCircle } from 'lucide-react';
import { PRESET_MAJORS, PRESET_CLASS_LEVELS } from '../hooks/useStudentProfile';

const CUSTOM_MAJOR_VALUE = '__custom__';

export default function StudentProfileModal({
  isOpen,
  initialProfile,
  noticeMessage,
  submitButtonLabel,
  onSave,
  onClose,
}) {
  const [studentId, setStudentId] = useState('');
  const [fullName, setFullName] = useState('');
  const [classLevel, setClassLevel] = useState('');
  const [majorSelect, setMajorSelect] = useState(PRESET_MAJORS[0]);
  const [customMajor, setCustomMajor] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setStudentId(initialProfile?.studentId || '');
    setFullName(initialProfile?.fullName || '');
    setClassLevel(initialProfile?.classLevel || 'ปวช.1');
    setErrorMsg('');

    const existingMajor = (initialProfile?.major || '').trim();
    if (!existingMajor) {
      setMajorSelect(PRESET_MAJORS[5]); // เทคโนโลยีสารสนเทศ as friendly default
      setCustomMajor('');
    } else if (PRESET_MAJORS.includes(existingMajor)) {
      setMajorSelect(existingMajor);
      setCustomMajor('');
    } else {
      setMajorSelect(CUSTOM_MAJOR_VALUE);
      setCustomMajor(existingMajor);
    }
  }, [isOpen, initialProfile]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalMajor =
      majorSelect === CUSTOM_MAJOR_VALUE ? customMajor.trim() : majorSelect;

    if (!studentId.trim()) {
      setErrorMsg('กรุณากรอกรหัสนักศึกษา');
      return;
    }
    if (!fullName.trim()) {
      setErrorMsg('กรุณากรอกชื่อ-นามสกุล');
      return;
    }
    if (!classLevel.trim()) {
      setErrorMsg('กรุณาระบุระดับชั้น / กลุ่มเรียน (เช่น ปวช.1)');
      return;
    }
    if (!finalMajor) {
      setErrorMsg('กรุณาเลือกหรือระบุสาขาวิชา');
      return;
    }

    onSave({
      studentId: studentId.trim(),
      fullName: fullName.trim(),
      classLevel: classLevel.trim(),
      major: finalMajor,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="กรอกข้อมูลผู้เรียน"
        className="animate-pop-in max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E6F4EA] text-[#188038]">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                ข้อมูลผู้เรียน (Student Profile)
              </h2>
              <p className="text-xs text-slate-500">
                ระบบจะบันทึกข้อมูลไว้ในเครื่อง ไม่ต้องกรอกซ้ำระหว่างเรียน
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

        {/* Optional notice (e.g. triggered from Post-Test submit) */}
        {noticeMessage && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-medium text-amber-900">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <span>{noticeMessage}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {/* 1. Student ID */}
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
              value={studentId}
              onChange={(e) => {
                setStudentId(e.target.value);
                setErrorMsg('');
              }}
              placeholder="เช่น 6720101001"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#188038] focus:outline-none focus:ring-2 focus:ring-[#188038]/20"
            />
          </div>

          {/* 2. Full Name */}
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
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                setErrorMsg('');
              }}
              placeholder="เช่น นายสมชาย ใจดี"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#188038] focus:outline-none focus:ring-2 focus:ring-[#188038]/20"
            />
          </div>

          {/* 3. Class Level / Group */}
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
                    setClassLevel(lvl);
                    setErrorMsg('');
                  }}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    classLevel === lvl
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
              value={classLevel}
              onChange={(e) => {
                setClassLevel(e.target.value);
                setErrorMsg('');
              }}
              placeholder="เช่น ปวช.1, ปวช.1/2 หรือ ปวช.2 กลุ่ม 1"
              className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#188038] focus:outline-none focus:ring-2 focus:ring-[#188038]/20"
            />
          </div>

          {/* 4. Major (Dropdown + Custom option) */}
          <div>
            <label
              htmlFor="profile-major-select"
              className="block text-xs font-bold text-slate-700 sm:text-sm"
            >
              4. สาขาวิชา <span className="text-rose-500">*</span>
            </label>
            <select
              id="profile-major-select"
              data-testid="profile-major-select"
              value={majorSelect}
              onChange={(e) => {
                setMajorSelect(e.target.value);
                setErrorMsg('');
              }}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-[#188038] focus:outline-none focus:ring-2 focus:ring-[#188038]/20"
            >
              {PRESET_MAJORS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
              <option value={CUSTOM_MAJOR_VALUE}>อื่นๆ (พิมพ์ระบุสาขาวิชาเอง)</option>
            </select>

            {majorSelect === CUSTOM_MAJOR_VALUE && (
              <input
                type="text"
                data-testid="profile-major-custom-input"
                value={customMajor}
                onChange={(e) => {
                  setCustomMajor(e.target.value);
                  setErrorMsg('');
                }}
                placeholder="พิมพ์ชื่อสาขาวิชาของคุณ เช่น การบัญชี, คอมพิวเตอร์ธุรกิจ"
                className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#188038] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#188038]/20"
              />
            )}
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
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
              data-testid="profile-save-btn"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#188038] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#137333]"
            >
              {submitButtonLabel ? (
                <UserCheck className="h-4 w-4" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {submitButtonLabel || 'บันทึกข้อมูลผู้เรียน'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
