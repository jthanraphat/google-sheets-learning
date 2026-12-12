import { useState, useEffect, useCallback } from 'react';
import {
  ClipboardCheck,
  CheckCircle2,
  XCircle,
  Send,
  RotateCcw,
  Award,
  Loader2,
  AlertCircle,
  UserCheck,
  Sparkles,
  FileSpreadsheet,
} from 'lucide-react';
import { POST_TEST_QUESTIONS } from '../data/postTestQuestions';
import {
  buildSubmissionPayload,
  submitResultsToGoogleSheets,
} from '../services/submitResults';
import { isGoogleSheetsConfigured } from '../config';

const POST_TEST_STORAGE_KEY = 'gsheets_pvc_posttest_v1';

function loadSavedPostTest() {
  try {
    const raw = window.localStorage.getItem(POST_TEST_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function PostTestPage({
  profile,
  isProfileComplete,
  stats,
  pendingSubmitAfterProfile,
  onClearPendingSubmit,
  onRequireProfileForSubmit,
  onPostTestSaved,
}) {
  const [answers, setAnswers] = useState({});
  const [submittedResult, setSubmittedResult] = useState(loadSavedPostTest);
  const [validationError, setValidationError] = useState('');

  // Teacher Google Sheets submission state
  const [isSending, setIsSending] = useState(false);
  const [sendStatus, setSendStatus] = useState(null); // { ok, mode, message, detail, payload }

  const totalQuestions = POST_TEST_QUESTIONS.length;
  const answeredCount = Object.keys(answers).length;

  useEffect(() => {
    if (submittedResult) {
      try {
        window.localStorage.setItem(
          POST_TEST_STORAGE_KEY,
          JSON.stringify(submittedResult)
        );
      } catch {
        // Ignore storage errors
      }
      onPostTestSaved?.(submittedResult);
    }
  }, [submittedResult, onPostTestSaved]);

  const handleSelectOption = (questionId, optionIndex) => {
    if (submittedResult) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
    setValidationError('');
  };

  const handleGradeQuiz = () => {
    if (answeredCount < totalQuestions) {
      const missing = POST_TEST_QUESTIONS.filter(
        (q) => answers[q.id] === undefined
      ).map((q) => q.id);
      setValidationError(
        `กรุณาตอบให้ครบทุกข้อก่อนตรวจคำตอบ (ยังไม่ได้ตอบข้อ: ${missing.join(', ')})`
      );
      return;
    }

    let score = 0;
    POST_TEST_QUESTIONS.forEach((q) => {
      if (answers[q.id] === q.correctIndex) {
        score += 1;
      }
    });

    const percentage = Math.round((score / totalQuestions) * 1000) / 10;
    const result = {
      score,
      total: totalQuestions,
      percentage,
      answers,
      gradedAt: new Date().toISOString(),
    };
    setSubmittedResult(result);
    setSendStatus(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetake = () => {
    setAnswers({});
    setSubmittedResult(null);
    setValidationError('');
    setSendStatus(null);
    try {
      window.localStorage.removeItem(POST_TEST_STORAGE_KEY);
    } catch {
      // Ignore
    }
    onPostTestSaved?.(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const performSendToTeacher = useCallback(async () => {
    if (!submittedResult) return;
    setIsSending(true);
    setSendStatus(null);

    const payload = buildSubmissionPayload({
      profile,
      stats,
      score: submittedResult.score,
      total: submittedResult.total,
    });

    const outcome = await submitResultsToGoogleSheets(payload);
    setSendStatus(outcome);
    setIsSending(false);
  }, [profile, stats, submittedResult]);

  // If user clicked "Submit to teacher" without profile, auto-submit once profile is saved
  useEffect(() => {
    if (pendingSubmitAfterProfile && isProfileComplete && submittedResult) {
      onClearPendingSubmit();
      performSendToTeacher();
    }
  }, [
    pendingSubmitAfterProfile,
    isProfileComplete,
    submittedResult,
    onClearPendingSubmit,
    performSendToTeacher,
  ]);

  const handleClickSubmitToTeacher = () => {
    if (!isProfileComplete) {
      onRequireProfileForSubmit();
      return;
    }
    performSendToTeacher();
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <header className="rounded-3xl border border-[#CEEAD6] bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#188038]">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F4EA] px-3 py-1">
            <ClipboardCheck className="h-3.5 w-3.5" />
            แบบทดสอบหลังเรียน (Post-Test)
          </span>
          <span className="text-slate-400">•</span>
          <span>ครอบคลุมทั้ง 7 หน่วย ({totalQuestions} ข้อ)</span>
        </div>
        <h1 className="mt-2.5 text-2xl font-bold text-slate-900 sm:text-3xl">
          แบบทดสอบวัดความเข้าใจ Google Sheets (Post-Test)
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          เลือกคำตอบที่ถูกต้องที่สุดให้ครบทั้ง {totalQuestions} ข้อ เมื่อตรวจคะแนนเสร็จแล้ว
          สามารถกดปุ่ม <strong>&ldquo;บันทึกและส่งผลการเรียนให้ครูผู้สอน&rdquo;</strong> เพื่อส่งคะแนนเข้า Google Sheets ของครูได้ทันที
        </p>

        {/* Live Quiz Progress (before grading) */}
        {!submittedResult && (
          <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span>ความคืบหน้าการทำข้อสอบ</span>
              <span className="text-[#188038]">
                ตอบแล้ว {answeredCount} / {totalQuestions} ข้อ
              </span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white">
              <div
                className="h-full rounded-full bg-[#188038] transition-all duration-300"
                style={{
                  width: `${Math.round((answeredCount / totalQuestions) * 100)}%`,
                }}
              />
            </div>
          </div>
        )}
      </header>

      {/* Graded Score Card + Submit to Teacher Section */}
      {submittedResult && (
        <section
          data-testid="posttest-result-card"
          className="animate-pop-in rounded-3xl border-2 border-[#188038] bg-white p-6 shadow-md"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#188038] text-white shadow-sm">
                <Award className="h-8 w-8" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F4EA] px-3 py-0.5 text-xs font-bold text-[#137333]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {submittedResult.percentage >= 80
                    ? 'ยอดเยี่ยมมาก! ผ่านเกณฑ์ระดับดีเยี่ยม'
                    : submittedResult.percentage >= 60
                    ? 'ผ่านเกณฑ์การประเมิน!'
                    : 'ลองทบทวนเฉลยด้านล่างแล้วสอบใหม่ได้นะ'}
                </div>
                <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  ได้คะแนน{' '}
                  <span data-testid="posttest-score-text" className="text-[#188038]">
                    {submittedResult.score}/{submittedResult.total}
                  </span>{' '}
                  <span className="text-lg font-bold text-slate-500">
                    ({submittedResult.percentage}%)
                  </span>
                </h2>
                <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                  ความคืบหน้าบทเรียนปัจจุบัน:{' '}
                  <strong>
                    ผ่านแล้ว {stats.completedUnits}/{stats.availableUnits} หน่วย
                  </strong>{' '}
                  ({stats.completedMissions}/{stats.totalMissions} ภารกิจ)
                </p>
              </div>
            </div>

            {/* Submit to Teacher & Retake Buttons */}
            <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
              <button
                type="button"
                data-testid="submit-to-teacher-btn"
                disabled={isSending}
                onClick={handleClickSubmitToTeacher}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#188038] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#137333] active:scale-[0.98] disabled:cursor-wait disabled:opacity-75"
              >
                {isSending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    กำลังส่งข้อมูลเข้า Google Sheets...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    บันทึกและส่งผลการเรียนให้ครูผู้สอน
                  </>
                )}
              </button>

              <button
                type="button"
                data-testid="retake-posttest-btn"
                onClick={handleRetake}
                className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                ทำแบบทดสอบใหม่อีกครั้ง
              </button>
            </div>
          </div>

          {/* Profile Hint before sending */}
          {!isProfileComplete && !sendStatus && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-medium text-amber-900">
              <UserCheck className="h-4 w-4 shrink-0 text-amber-600" />
              <span>
                ยังไม่ได้กรอกข้อมูลผู้เรียน — เมื่อกดปุ่ม &ldquo;บันทึกและส่งผลการเรียนให้ครูผู้สอน&rdquo;
                ระบบจะเปิดหน้าต่างให้กรอกชื่อและรหัสนักศึกษาก่อนส่งอัตโนมัติ
              </span>
            </div>
          )}

          {/* Submission Status Result */}
          {sendStatus && (
            <div
              data-testid="teacher-submit-status"
              role="status"
              aria-live="polite"
              className={`animate-pop-in mt-5 rounded-2xl border p-4 ${
                sendStatus.ok
                  ? 'border-[#188038]/40 bg-[#E6F4EA]/70'
                  : 'border-rose-300 bg-rose-50'
              }`}
            >
              <div className="flex items-start gap-3">
                {sendStatus.ok ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#188038]" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-sm font-bold ${
                        sendStatus.ok ? 'text-[#137333]' : 'text-rose-800'
                      }`}
                    >
                      {sendStatus.message}
                    </span>
                    {sendStatus.mode === 'demo' && (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                        Demo Mode
                      </span>
                    )}
                    {sendStatus.mode === 'live' && sendStatus.ok && (
                      <span className="rounded-full bg-[#188038] px-2.5 py-0.5 text-[11px] font-bold text-white">
                        Google Sheets Connected
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-slate-700">{sendStatus.detail}</p>

                  {/* Submitted Data Receipt */}
                  {sendStatus.payload && (
                    <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3 text-xs">
                      <div className="mb-2 flex items-center gap-1.5 font-bold text-slate-800">
                        <FileSpreadsheet className="h-4 w-4 text-[#188038]" />
                        สรุปข้อมูลที่ส่งบันทึก (JSON Payload):
                      </div>
                      <div className="grid gap-1.5 text-slate-600 sm:grid-cols-2">
                        <div>
                          <span className="font-semibold text-slate-800">วันเวลา:</span>{' '}
                          {sendStatus.payload.timestamp}
                        </div>
                        <div>
                          <span className="font-semibold text-slate-800">รหัสนักศึกษา:</span>{' '}
                          {sendStatus.payload.studentId}
                        </div>
                        <div>
                          <span className="font-semibold text-slate-800">ชื่อ-นามสกุล:</span>{' '}
                          {sendStatus.payload.fullName}
                        </div>
                        <div>
                          <span className="font-semibold text-slate-800">ระดับชั้น / สาขา:</span>{' '}
                          {sendStatus.payload.classLevel} • {sendStatus.payload.major}
                        </div>
                        <div className="sm:col-span-2">
                          <span className="font-semibold text-slate-800">ความคืบหน้า:</span>{' '}
                          {sendStatus.payload.completedUnits}
                        </div>
                        <div>
                          <span className="font-semibold text-slate-800">คะแนน Post-Test:</span>{' '}
                          <span className="font-bold text-[#188038]">
                            {sendStatus.payload.postTestScore} ({sendStatus.payload.percentage}%)
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Teacher Config Note */}
          {!isGoogleSheetsConfigured() && !sendStatus && (
            <p className="mt-3 text-[11px] text-slate-400">
              * สำหรับครูผู้สอน: สามารถนำ Web App URL ของ Google Apps Script มาใส่ในไฟล์{' '}
              <code className="font-mono">src/config.js</code> เพื่อรับข้อมูลเข้า Google Sheets จริง (ดูคู่มือใน{' '}
              <code className="font-mono">SETUP_GOOGLE_SHEETS.md</code>)
            </p>
          )}
        </section>
      )}

      {/* Questions List (Quiz Mode or Graded Review Mode) */}
      <section className="space-y-4">
        {POST_TEST_QUESTIONS.map((q, qIdx) => {
          const chosenIndex = submittedResult
            ? submittedResult.answers?.[q.id]
            : answers[q.id];
          const isGraded = Boolean(submittedResult);
          const isUserCorrect = isGraded && chosenIndex === q.correctIndex;

          return (
            <article
              key={q.id}
              className={`rounded-2xl border bg-white p-5 shadow-2xs transition-colors ${
                isGraded
                  ? isUserCorrect
                    ? 'border-[#CEEAD6]'
                    : 'border-rose-200'
                  : chosenIndex !== undefined
                  ? 'border-[#188038]/40'
                  : 'border-slate-200'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-lg bg-[#E6F4EA] px-2.5 py-1 text-xs font-bold text-[#137333]">
                  ข้อที่ {qIdx + 1} • {q.unit}
                </span>
                {isGraded && (
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      isUserCorrect
                        ? 'bg-[#E6F4EA] text-[#137333]'
                        : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {isUserCorrect ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        ตอบถูก
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3.5 w-3.5" />
                        ตอบผิด
                      </>
                    )}
                  </span>
                )}
              </div>

              <h3 className="mt-3 text-base font-bold text-slate-900">
                {q.question}
              </h3>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {q.options.map((optText, optIdx) => {
                  const letter = ['ก', 'ข', 'ค', 'ง'][optIdx];
                  const isSelected = chosenIndex === optIdx;
                  const isCorrectOption = q.correctIndex === optIdx;

                  let buttonStyle =
                    'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-[#188038]/60 hover:bg-[#E6F4EA]/40';

                  if (isGraded) {
                    if (isCorrectOption) {
                      buttonStyle =
                        'border-[#188038] bg-[#E6F4EA] text-[#137333] font-semibold';
                    } else if (isSelected && !isCorrectOption) {
                      buttonStyle =
                        'border-rose-400 bg-rose-50 text-rose-800 font-semibold';
                    } else {
                      buttonStyle = 'border-slate-200 bg-slate-50/40 text-slate-500';
                    }
                  } else if (isSelected) {
                    buttonStyle =
                      'border-[#188038] bg-[#E6F4EA] text-[#137333] ring-1 ring-[#188038] font-semibold';
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      data-testid={`q-${q.id}-opt-${optIdx}`}
                      disabled={isGraded}
                      onClick={() => handleSelectOption(q.id, optIdx)}
                      className={`flex items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition-all ${buttonStyle}`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                          isGraded && isCorrectOption
                            ? 'bg-[#188038] text-white'
                            : isGraded && isSelected && !isCorrectOption
                            ? 'bg-rose-500 text-white'
                            : isSelected
                            ? 'bg-[#188038] text-white'
                            : 'bg-white text-slate-600 ring-1 ring-slate-200'
                        }`}
                      >
                        {letter}
                      </span>
                      <span className="leading-snug">{optText}</span>
                    </button>
                  );
                })}
              </div>

              {/* Explanation after grading */}
              {isGraded && (
                <div className="mt-3 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
                  <span className="font-bold text-[#188038]">เฉลย: </span>
                  {q.explanation}
                </div>
              )}
            </article>
          );
        })}
      </section>

      {/* Bottom Grade Action */}
      {!submittedResult && (
        <div className="sticky bottom-3 z-20 rounded-2xl border border-[#CEEAD6] bg-white/95 p-4 shadow-lg backdrop-blur">
          {validationError && (
            <div
              role="alert"
              className="mb-3 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900"
            >
              <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
              <span>{validationError}</span>
            </div>
          )}
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <div className="text-xs font-semibold text-slate-600 sm:text-sm">
              ตอบคำถามแล้ว{' '}
              <span className="font-bold text-[#188038]">
                {answeredCount} / {totalQuestions}
              </span>{' '}
              ข้อ
            </div>
            <button
              type="button"
              data-testid="grade-posttest-btn"
              onClick={handleGradeQuiz}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#188038] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#137333] sm:w-auto"
            >
              <ClipboardCheck className="h-5 w-5" />
              ตรวจคำตอบและดูคะแนน
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
