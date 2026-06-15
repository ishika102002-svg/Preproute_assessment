import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { TrendingUp, ClipboardList, CalendarDays, ChevronRight, CheckCircle } from "lucide-react";
import API from "../api/axios";
import { useTest } from "../context/TestContext";

type ToastType = "success" | "error";
type LiveUntilType = "always" | "1week" | "2weeks" | "3weeks" | "1month" | "custom";
type PublishTabType = "now" | "schedule";

// ======================
// Toast
// ======================
const Toast = ({ message, type, onClose }: { message: string; type: ToastType; onClose: () => void }) => {
  return (
    <>
      <style>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .toast-slide-up { animation: slide-up 0.25s ease-out forwards; }
      `}</style>
      <div className={["toast-slide-up fixed bottom-6 right-6 z-50 flex items-start gap-3 px-4 py-3.5 rounded-xl shadow-lg border max-w-sm",
        type === "success" ? "bg-green-50 border-green-200 text-green-800" : "bg-red-50 border-red-200 text-red-800"].join(" ")}>
        <span className="text-lg mt-0.5">{type === "success" ? "✓" : "✕"}</span>
        <p className="text-[13.5px] font-medium flex-1">{message}</p>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 ml-2 text-sm">✕</button>
      </div>
    </>
  );
};

// ======================
// Sidebar
// ======================
const Sidebar = ({ questions, currentQuestionCount }: { questions: any[]; currentQuestionCount: number }) => {
  const links = [
    { label: "Dashboard", href: "/dashboard", icon: <TrendingUp size={18} /> },
    { label: "Test Creation", href: "/test-creation", icon: <ClipboardList size={18} /> },
    { label: "Test Tracking", href: "/test-tracking", icon: <CalendarDays size={18} /> },
  ];

  return (
    <aside className="w-[210px] min-h-screen bg-white border-r border-gray-200 flex flex-col shrink-0">
      <div className="px-5 pt-5 pb-4">
        <img src="/company.jpg" alt="PrepRoute" className="h-10 w-auto object-contain" />
      </div>
      <nav className="flex flex-col px-3 gap-1 mb-4">
        {links.map(({ label, href, icon }) => {
          const isActive = label === "Test Creation";
          return (
            <a key={label} href={href}
              className={["flex items-center gap-3 px-3 py-[10px] rounded-lg text-[13.5px] font-medium transition-colors no-underline",
                isActive ? "bg-blue-50 text-blue-600 border-l-[3px] border-blue-600 pl-[10px]"
                  : "text-gray-500 hover:bg-gray-50 border-l-[3px] border-transparent"].join(" ")}>
              <span className={isActive ? "text-blue-600" : "text-gray-400"}>{icon}</span>
              {label}
            </a>
          );
        })}
      </nav>

      <div className="border-t border-gray-100 pt-3 px-3">
        <p className="text-[12px] font-semibold text-gray-500 uppercase tracking-wide px-2 mb-1">Question creation</p>
        <p className="text-[12px] text-gray-400 px-2 mb-3">Total Questions . {currentQuestionCount}</p>
        <div className="flex flex-col gap-1.5 overflow-y-auto max-h-[480px] pr-1">
          {questions.map((q, i) => (
            <div key={i}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-[12.5px] font-medium bg-green-50 text-green-700 border border-green-200">
              <span className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span className="flex-1 truncate">Question {i + 1}</span>
              <ChevronRight size={14} className="shrink-0 text-gray-400" />
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

// ======================
// Topbar
// ======================
const Topbar = () => (
  <header className="h-[60px] bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0">
    <p className="text-[15px] font-semibold text-gray-800">Test creation</p>
    <div className="flex items-center gap-2.5 cursor-pointer">
      <div className="w-9 h-9 rounded-full bg-amber-400 flex items-center justify-center text-white font-bold text-sm">AW</div>
      <div className="leading-tight">
        <p className="text-[13px] font-semibold text-gray-800">Alex Wando</p>
        <p className="text-[11px] text-gray-400">Admin</p>
      </div>
    </div>
  </header>
);

// ======================
// Preview & Publish Page
// ======================
const PreviewPublish = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { testDetails } = useTest();
  const { testId, test, questions = [] } = location.state || {};

  const effectiveTestId = testId || testDetails?.testId;
  const previewTest = test || (testDetails ? {
    type: testDetails.type,
    name: testDetails.testName,
    subject: testDetails.subjectName,
    topics: testDetails.topicNames,
    sub_topics: testDetails.subTopicNames,
    total_time: testDetails.totalTime,
    total_marks: testDetails.totalMarks,
    difficulty: testDetails.difficulty,
  } : null);
  const previewQuestions = Array.isArray(questions) ? questions : [];

  const [publishTab, setPublishTab] = useState<PublishTabType>("now");
  const [liveUntil, setLiveUntil] = useState<LiveUntilType>("always");
  const [scheduleDate, setScheduleDate] = useState("");
  const [scheduleTime, setScheduleTime] = useState("");
  const [endDate, setEndDate] = useState("");
  const [endTime, setEndTime] = useState("");
  const [publishing, setPublishing] = useState(false);
  const [published, setPublished] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);

  const showToast = (message: string, type: ToastType = "success") => setToast({ message, type });

  const handlePublish = async () => {
    if (!effectiveTestId) {
      showToast("Unable to publish: missing test id", "error");
      return;
    }
    if (publishTab === "schedule" && !scheduleDate) {
      showToast("Please select a schedule date", "error"); return;
    }
    if (liveUntil === "custom" && !endDate) {
      showToast("Please select an end date for custom duration", "error"); return;
    }

    setPublishing(true);
    try {
      await API.put(`/tests/${effectiveTestId}`, { status: "live" });
      setPublished(true);
      showToast("Test published successfully! 🎉");
      navigate("/dashboard");
    } catch (error: any) {
      const msg = error?.response?.data?.message || "Failed to publish test";
      showToast(msg, "error");
    } finally {
      setPublishing(false);
    }
  };

  const liveUntilOptions: { value: LiveUntilType; label: string }[] = [
    { value: "always", label: "Always Available" },
    { value: "3weeks", label: "3 Weeks" },
    { value: "1week", label: "1 Week" },
    { value: "1month", label: "1 Month" },
    { value: "2weeks", label: "2 Weeks" },
    { value: "custom", label: "Custom Duration" },
  ];

  const typeLabel = previewTest?.type === "chapterwise" ? "Chapter Wise" : previewTest?.type === "pyq" ? "PYQ" : "Mock Test";

  return (
    <div className="flex bg-[#F3F4F6] min-h-screen">
      <Sidebar questions={previewQuestions} currentQuestionCount={previewQuestions.length} />

    <div className="flex flex-col flex-1">
        <Topbar />

      <main
  style={{
    flex: 1,
    padding: "24px",
    paddingBottom: "40px",
    height: "calc(100vh - 60px)",
    overflowY: "scroll",
    overflowX: "hidden",
    
  }}
>

          {/* Success badge */}
          <div className="flex items-center gap-3 mb-5">
            <p className="text-[15px] font-semibold text-gray-800">Test created</p>
            <span className="flex items-center gap-1.5 bg-green-50 border border-green-200 text-green-700 text-[12.5px] font-medium px-3 py-1 rounded-full">
              <CheckCircle size={13} className="text-green-500" />
              All {previewQuestions.length} Questions done
            </span>
          </div>

          {/* Test Card */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="bg-gray-900 text-white text-[12px] font-semibold px-3 py-1 rounded-full">{typeLabel}</span>
                <button className="text-blue-500 hover:text-blue-700" onClick={() => navigate(-1)}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
              </div>
              <div className="flex items-center gap-5 text-[13px] text-gray-500">
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  {previewTest?.total_time || 0} Min
                </span>
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                  {previewQuestions.length} Q's
                </span>
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                  {previewTest?.total_marks || 0} Marks
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 mb-3">
              <h2 className="text-[18px] font-bold text-gray-900">{previewTest?.name || "Test"}</h2>
              <span className={`flex items-center gap-1 text-[12px] font-semibold px-3 py-1 rounded-full ${
                previewTest?.difficulty === "easy" ? "bg-green-100 text-green-700" :
                previewTest?.difficulty === "medium" ? "bg-yellow-100 text-yellow-700" :
                "bg-red-100 text-red-700"}`}>
                🌿 {previewTest?.difficulty ? previewTest.difficulty.charAt(0).toUpperCase() + previewTest.difficulty.slice(1) : "Easy"}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 text-[13px]">
              <div className="flex gap-2">
                <span className="text-gray-400 w-20">Subject</span>
                <span className="text-gray-600">: {previewTest?.subject || "—"}</span>
              </div>
              {previewTest?.topics?.length > 0 && (
                <div className="flex gap-2 items-start">
                  <span className="text-gray-400 w-20">Topic</span>
                  <span className="text-gray-600">:&nbsp;</span>
                  <div className="flex flex-wrap gap-1.5">
                    {(Array.isArray(previewTest.topics) ? previewTest.topics : []).map((t: string, i: number) => (
                      <span key={i} className="px-2.5 py-0.5 border border-yellow-400 text-yellow-600 rounded-full text-[12px]">{t}</span>
                    ))}
                  </div>
                </div>
              )}
              {previewTest?.sub_topics?.length > 0 && (
                <div className="flex gap-2 items-start">
                  <span className="text-gray-400 w-20">Sub Topic</span>
                  <span className="text-gray-600">:&nbsp;</span>
                  <div className="flex flex-wrap gap-1.5">
                    {(Array.isArray(previewTest.sub_topics) ? previewTest.sub_topics : []).map((s: string, i: number) => (
                      <span key={i} className="px-2.5 py-0.5 border border-yellow-400 text-yellow-600 rounded-full text-[12px]">{s}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Publish Section - MOVED UP FOR VISIBILITY */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">

            {/* Publish Now / Schedule Publish tabs */}
            <div className="flex gap-1 mb-6 border-b border-gray-100 pb-0">
              <button
                onClick={() => setPublishTab("now")}
                className={`px-5 py-2.5 text-[13.5px] font-medium rounded-t-lg border-b-2 transition-colors ${
                  publishTab === "now"
                    ? "border-gray-800 text-gray-900 font-semibold"
                    : "border-transparent text-gray-400 hover:text-gray-600"
                }`}
              >
                Publish Now
              </button>
              <button
                onClick={() => setPublishTab("schedule")}
                className={`px-5 py-2.5 text-[13.5px] font-medium rounded-t-lg border-b-2 transition-colors ${
                  publishTab === "schedule"
                    ? "border-gray-800 text-gray-900 font-semibold"
                    : "border-transparent text-gray-400 hover:text-gray-600"
                }`}
              >
                Schedule Publish
              </button>
            </div>

            {/* Schedule Date & Time (only for schedule tab) */}
            {publishTab === "schedule" && (
              <div className="mb-6">
                <p className="text-[14px] font-semibold text-gray-800 mb-3">Select Date and Time</p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative">
                    <input
                      type="date"
                      value={scheduleDate}
                      onChange={(e) => setScheduleDate(e.target.value)}
                      className="w-full h-[46px] border border-gray-200 rounded-xl px-4 text-[13.5px] text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="relative">
                    <select
                      value={scheduleTime}
                      onChange={(e) => setScheduleTime(e.target.value)}
                      className="w-full h-[46px] border border-gray-200 rounded-xl px-4 pr-10 text-[13.5px] text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
                    >
                      <option value="">Select Time</option>
                      {Array.from({ length: 24 }, (_, h) =>
                        ["00", "30"].map((m) => {
                          const val = `${String(h).padStart(2, "0")}:${m}`;
                          return <option key={val} value={val}>{val}</option>;
                        })
                      )}
                    </select>
                    <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Live Until */}
            <div className="mb-6">
              <p className="text-[14px] font-semibold text-gray-800 mb-1">Live Until</p>
              <p className="text-[13px] text-gray-400 mb-4">Choose how long this test should remain available on the platform.</p>

              <div className="grid grid-cols-2 gap-x-12 gap-y-3">
                {liveUntilOptions.map(({ value, label }) => (
                  <label key={value} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="liveUntil"
                      checked={liveUntil === value}
                      onChange={() => setLiveUntil(value)}
                      className="w-5 h-5 accent-blue-600"
                    />
                    <span className="text-[13.5px] text-gray-700">{label}</span>
                  </label>
                ))}
              </div>

              {/* Custom Duration date pickers */}
              {liveUntil === "custom" && (
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="relative">
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      placeholder="Select End Date"
                      className="w-full h-[46px] border border-gray-200 rounded-xl px-4 text-[13.5px] text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="relative">
                    <select
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      className="w-full h-[46px] border border-gray-200 rounded-xl px-4 pr-10 text-[13.5px] text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
                    >
                      <option value="">Select End Time</option>
                      {Array.from({ length: 24 }, (_, h) =>
                        ["00", "30"].map((m) => {
                          const val = `${String(h).padStart(2, "0")}:${m}`;
                          return <option key={val} value={val}>{val}</option>;
                        })
                      )}
                    </select>
                    <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              <button
                onClick={() => navigate(-1)}
                className="px-8 py-2.5 rounded-xl border border-gray-300 text-gray-600 text-[13.5px] hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handlePublish}
                disabled={publishing || published}
                className="px-10 py-2.5 rounded-xl bg-blue-600 text-white text-[13.5px] font-medium hover:bg-blue-700 transition-colors disabled:opacity-60"
              >
                {published ? "Published! ✓" : publishing ? "Publishing..." : "Publish Test"}
              </button>
            </div>
          </div>

          {/* Questions Preview Section */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
              <div>
                <p className="text-[15px] font-semibold text-gray-800">Questions Preview</p>
                <p className="text-[13px] text-gray-500">Review all questions with their options.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => navigate(`/test-creation/edit/${effectiveTestId}`)}
                  className="px-4 py-2 rounded-xl border border-gray-300 text-gray-700 text-[13px] hover:bg-gray-50 transition-colors"
                >
                  Edit Test
                </button>
                <button
                  onClick={() => navigate("/test-creation/questions", { state: { testId: effectiveTestId, testDetails, questions: previewQuestions, currentIndex: 0 } })}
                  className="px-4 py-2 rounded-xl border border-blue-600 text-blue-600 text-[13px] hover:bg-blue-50 transition-colors"
                >
                  Edit Questions
                </button>
              </div>
            </div>

          
          <div className="space-y-4">
              {previewQuestions.length === 0 ? (
                <div className="text-gray-500 text-[13px]">No questions are available to preview yet.</div>
              ) : previewQuestions.map((q: any, index: number) => (
                <div key={q.id || index} className="rounded-2xl border border-gray-100 p-5 bg-gray-50">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                    <p className="text-[14px] font-semibold text-gray-900">Question {index + 1}</p>
                    <div className="flex items-center gap-3">
                      <span className="text-[12px] text-gray-500">Answer: {q.correct_option}</span>
                      <button
                        onClick={() => navigate("/test-creation/questions", { state: { testId: effectiveTestId, testDetails, questions: previewQuestions, currentIndex: index } })}
                        className="rounded-full border border-blue-600 px-3 py-1 text-[12px] text-blue-600 hover:bg-blue-50 transition-colors"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                  <p className="text-[14px] text-gray-700 mb-4">{q.question}</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {(["option1", "option2", "option3", "option4"] as const).map((opt) => (
                      <div key={opt} className={[`rounded-2xl border p-3 text-[13px]`, q.correct_option === opt ? "bg-blue-50 border-blue-200 text-blue-800" : "bg-white border-gray-200 text-gray-700"].join(" ")}>
                        <span className="font-semibold capitalize mr-2">{opt.replace("option", "")}. </span>
                        {q[opt] || "-"}
                      </div>
                    ))}
                  </div>
                  {q.explanation && (
                    <p className="mt-3 text-[12.5px] text-gray-500">Explanation: {q.explanation}</p>
                  )}

                </div>
              ))}

              
            </div>
          </div>
        </main>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default PreviewPublish;