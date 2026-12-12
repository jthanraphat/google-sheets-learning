import { CheckCircle2, Circle, PartyPopper, ArrowRight, RotateCcw } from 'lucide-react';

export default function MissionChecklist({
  unitTitle,
  missions,
  allDone,
  onResetSandbox,
  nextActionLabel,
  onNextAction,
}) {
  const completedCount = missions.filter((m) => m.done).length;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 sm:text-lg">
            รายการภารกิจฝึกปฏิบัติ ({completedCount}/{missions.length})
          </h2>
          <p className="text-xs text-slate-500 sm:text-sm">
            ลงมือทำในตารางจำลองด้านล่างให้ครบทุกข้อ ระบบจะตรวจให้อัตโนมัติ
          </p>
        </div>
        <button
          type="button"
          onClick={onResetSandbox}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 active:scale-[0.98]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          เริ่มตารางใหม่ (Reset)
        </button>
      </div>

      {/* Mission Cards */}
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {missions.map((mission, idx) => (
          <div
            key={mission.id}
            className={`flex items-start gap-3 rounded-xl border p-3.5 transition-all ${
              mission.done
                ? 'border-[#188038]/30 bg-[#E6F4EA]/70'
                : 'border-slate-200 bg-slate-50/70'
            }`}
          >
            <div className="mt-0.5 shrink-0">
              {mission.done ? (
                <CheckCircle2 className="h-5 w-5 text-[#188038]" />
              ) : (
                <Circle className="h-5 w-5 text-slate-300" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wide text-slate-400">
                  ข้อ {idx + 1}
                </span>
                {mission.done && (
                  <span className="rounded-full bg-[#188038] px-2 py-0.5 text-[10px] font-bold text-white">
                    สำเร็จ!
                  </span>
                )}
              </div>
              <div
                className={`mt-0.5 text-sm font-semibold ${
                  mission.done ? 'text-[#137333]' : 'text-slate-800'
                }`}
              >
                {mission.title}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {mission.hint}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Celebration Banner when all missions are completed */}
      {allDone && (
        <div
          role="status"
          aria-live="polite"
          className="animate-pop-in mt-4 flex flex-col items-start justify-between gap-4 rounded-2xl border-2 border-[#188038] bg-[#E6F4EA] p-4 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#188038] text-white shadow-sm">
              <PartyPopper className="h-6 w-6" />
            </div>
            <div>
              <div className="text-base font-bold text-[#137333]">
                ผ่านภารกิจ! ยอดเยี่ยมมาก 🎉
              </div>
              <p className="text-sm text-slate-700">
                คุณทำภารกิจใน{unitTitle}ครบทั้ง {missions.length} ข้อแล้ว ระบบได้บันทึกความคืบหน้าไว้เรียบร้อย
              </p>
            </div>
          </div>
          {onNextAction && (
            <button
              type="button"
              onClick={onNextAction}
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#188038] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#137333] sm:w-auto"
            >
              {nextActionLabel}
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      )}
    </section>
  );
}
