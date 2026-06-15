import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { TrendingUp, ClipboardList, CalendarDays, ChevronRight, Trash2, Plus } from "lucide-react";
import API from "../api/axios";
import Select from "react-select";
import { useTest } from "../context/TestContext";

type ToastType = "success" | "error";

// ======================
// Toast
// ======================
const Toast = ({ message, type, onClose }: { message: string; type: ToastType; onClose: () => void }) => {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);
  return (
    <>
      <style>{`
        @keyframes slide-up { from { opacity:0; transform:translateY(16px);} to { opacity:1; transform:translateY(0);} }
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
const Sidebar = ({
  questions, currentIndex, onSelect,
}: {
  questions: any[]; currentIndex: number; onSelect: (i: number) => void;
}) => {
  const navLinks = [
    { label: "Dashboard", href: "/dashboard", icon: <TrendingUp size={16} /> },
    { label: "Test Creation", href: "/test-creation", icon: <ClipboardList size={16} /> },
    { label: "Test Tracking", href: "/test-tracking", icon: <CalendarDays size={16} /> },
  ];
  return (
    <aside className="w-[200px] min-h-screen bg-white border-r border-gray-200 flex flex-col shrink-0">
      <div className="px-5 pt-5 pb-5">
        <img src="/company.jpg" alt="PrepRoute" className="h-8 w-auto object-contain" />
      </div>
      <nav className="flex flex-col px-3 gap-0.5">
        {navLinks.map(({ label, href, icon }) => {
          const isActive = label === "Test Creation";
          return (
            <a key={label} href={href}
              className={["flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-colors no-underline",
                isActive ? "bg-blue-50 text-blue-600 border-l-[3px] border-blue-600 pl-[10px]"
                  : "text-gray-500 hover:bg-gray-50 border-l-[3px] border-transparent"].join(" ")}>
              <span className={isActive ? "text-blue-600" : "text-gray-400"}>{icon}</span>
              {label}
            </a>
          );
        })}
      </nav>
      <div className="mt-5 px-3 border-t border-gray-100 pt-4">
        <p className="text-[10.5px] font-semibold text-gray-400 uppercase tracking-widest px-2 mb-1">Question Creation</p>
        <p className="text-[12px] text-gray-400 px-2 mb-3">Total Questions . {questions.length}</p>
        <div className="flex flex-col gap-1 overflow-y-auto max-h-[500px]">
          {questions.map((q, i) => {
            const isDone = Boolean(q.question?.trim());
            const isCurrent = i === currentIndex;
            return (
              <button key={i} onClick={() => onSelect(i)}
                className={["flex items-center gap-2 px-2.5 py-2 rounded-lg text-[12.5px] font-medium transition-colors w-full text-left",
                  isDone || isCurrent
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : "bg-gray-50 text-gray-400 border border-gray-200"].join(" ")}>
                {isDone ? (
                  <span className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                    <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                ) : (
                  <span className="w-4 h-4 rounded-full border-2 border-gray-300 shrink-0" />
                )}
                <span className="flex-1">Question {i + 1}</span>
                <ChevronRight size={13} className="text-gray-400 shrink-0" />
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
};

// ======================
// Topbar
// ======================
const Topbar = ({ testType, onPublish }: { testType: string; onPublish: () => void }) => (
  <header className="h-[56px] bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0">
    <nav className="flex items-center gap-1.5 text-[13px]">
      {["Test Creation", "Create Test", testType].map((c, i, arr) => (
        <span key={c} className="flex items-center gap-1.5">
          {i > 0 && <span className="text-gray-300">/</span>}
          <span className={i === arr.length - 1 ? "text-gray-800 font-semibold" : "text-gray-400"}>{c}</span>
        </span>
      ))}
    </nav>
    <div className="flex items-center gap-3">
      <button onClick={onPublish}
        className="px-5 py-2 bg-blue-600 text-white text-[13px] font-medium rounded-lg hover:bg-blue-700 transition-colors">
        Publish
      </button>
      <div className="flex items-center gap-2 cursor-pointer">
        <div className="w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center text-white font-bold text-xs">AW</div>
        <div className="leading-tight">
          <p className="text-[13px] font-semibold text-gray-800">Alex Wando</p>
          <p className="text-[11px] text-gray-400">Admin</p>
        </div>
        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  </header>
);

// ======================
// Test Banner
// ======================
const TestBanner = ({ test, topicNames, subTopicNames }: {
  test: any; topicNames: string[]; subTopicNames: string[];
}) => {
  const typeLabel =
    test?.type === "chapterwise" ? "Chapter Wise"
    : test?.type === "pyq" ? "PYQ" : "Mock Test";

  const diffColor =
    test?.difficulty === "easy" ? "bg-green-100 text-green-700"
    : test?.difficulty === "medium" ? "bg-yellow-100 text-yellow-700"
    : "bg-red-100 text-red-700";

  // Convert API difficulty values to display labels
  const displayDifficulty = () => {
    if (test?.difficulty === "easy") return "Easy";
    if (test?.difficulty === "medium") return "Medium";
    if (test?.difficulty === "hard") return "Difficult";
    return "Easy";
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm px-6 py-5 mb-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="bg-gray-900 text-white text-[10px] font-semibold px-3 py-1 rounded-full">{typeLabel}</span>
            <button className="text-blue-500 hover:text-blue-700 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
          </div>
          <div className="flex items-center gap-2.5 mb-4">
            <h2 className="text-[15px] font-bold text-gray-900">{test?.name || "Test"}</h2>
            <span className={`text-[10.5px] font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 ${diffColor}`}>
              🌿 {displayDifficulty()}
            </span>
          </div>
          <div className="flex flex-col gap-2 text-[12px]">
            <div className="flex items-center gap-2">
              <span className="text-gray-500 font-medium w-14">Subject</span>
              <span className="text-gray-400">:</span>
              <span className="text-gray-700">{test?.subject || "—"}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-500 font-medium w-14">Topic</span>
              <span className="text-gray-400">:</span>
              <div className="flex flex-wrap gap-1.5">
                {topicNames.length > 0
                  ? topicNames.map((t, i) => (
                      <span key={i} className="px-2.5 py-0.5 border border-yellow-300 bg-yellow-50 text-yellow-700 rounded-full text-[11px]">{t}</span>
                    ))
                  : <span className="text-gray-400">—</span>
                }
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-500 font-medium w-14">Sub Topic</span>
              <span className="text-gray-400">:</span>
              <div className="flex flex-wrap gap-1.5">
                {subTopicNames.length > 0
                  ? subTopicNames.map((s, i) => (
                      <span key={i} className="px-2.5 py-0.5 border border-yellow-300 bg-yellow-50 text-yellow-700 rounded-full text-[11px]">{s}</span>
                    ))
                  : <span className="text-gray-400">—</span>
                }
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-6 text-[12px] text-gray-600 shrink-0 ml-8">
          <span className="flex items-center gap-1.5 font-medium">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-gray-700">{test?.total_time || 0}</span> Min
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2" />
            </svg>
            <span className="text-gray-700">{test?.total_questions || 0}</span> Q's
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10" />
            </svg>
            <span className="text-gray-700">{test?.total_marks || 0}</span> Marks
          </span>
        </div>
      </div>
    </div>
  );
};

// ======================
// Empty question template
// ======================
const emptyQuestion = () => ({
  question: "", option1: "", option2: "", option3: "", option4: "",
  correct_option: "", explanation: "", difficulty: "",
  topic_id: "", sub_topic_id: "", media_url: "",
});

// ======================
// Add Questions Page
// ======================
const AddQuestions = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { testDetails } = useTest();
  const locationState = location.state as { questions?: any[]; currentIndex?: number; testDetails?: any } | undefined;

  // If no test details in context, show error
  if (!testDetails && !locationState?.testDetails) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">No Test Found</h1>
          <p className="text-gray-600 mb-6">Please create a test first before adding questions.</p>
          <button
            onClick={() => navigate("/test-creation")}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Create Test
          </button>
        </div>
      </div>
    );
  }

  const effectiveTestDetails = testDetails || locationState?.testDetails;
  const { testId, testName, subjectId, subjectName, topicNames, subTopicNames, totalQuestions, totalTime, totalMarks, type, correctMarks } = effectiveTestDetails;

  const initialQuestions = locationState?.questions?.length ? locationState.questions : [emptyQuestion()];
  const initialIndex = typeof locationState?.currentIndex === "number" ? locationState.currentIndex : 0;

  const [questions, setQuestions] = useState<any[]>(initialQuestions);
  const [currentIndex, setCurrentIndex] = useState(Math.min(Math.max(initialIndex, 0), initialQuestions.length - 1));
  const [formTopics, setFormTopics] = useState<any[]>([]);
  const [formSubTopics, setFormSubTopics] = useState<any[]>([]);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);

  const showToast = (message: string, type: ToastType = "success") => setToast({ message, type });
  const current = questions[currentIndex];

  // Load form topics and subtopics when component mounts
  useEffect(() => {
    const loadTopicsAndSubTopics = async () => {
      try {
        if (effectiveTestDetails.topics?.length > 0) {
          const res = await API.post("/sub-topics/multi-topics", { topicIds: effectiveTestDetails.topics });
          setFormSubTopics(res.data.data || []);
        }
        
        if (effectiveTestDetails.subjectId) {
          const topicsRes = await API.get(`/topics/subject/${effectiveTestDetails.subjectId}`);
          setFormTopics(topicsRes.data.data || []);
        }
      } catch (err) {
        console.error("Error loading topics and subtopics:", err);
      }
    };

    loadTopicsAndSubTopics();
  }, [effectiveTestDetails]);

  // Load subtopics for optional form dropdown when topic_id changes
  useEffect(() => {
    const tid = current?.topic_id;
    if (!tid) { setFormSubTopics([]); return; }
    const fetch = async () => {
      try {
        const res = await API.post("/sub-topics/multi-topics", { topicIds: [tid] });
        setFormSubTopics(res.data.data || []);
      } catch { setFormSubTopics([]); }
    };
    fetch();
  }, [current?.topic_id]);

  const updateCurrent = (field: string, value: string) => {
    setQuestions((prev) => prev.map((q, i) => i === currentIndex ? { ...q, [field]: value } : q));
  };

  const addQuestion = () => {
    setQuestions((prev) => [...prev, emptyQuestion()]);
    setCurrentIndex(questions.length);
  };

  const deleteCurrentQuestion = () => {
    if (questions.length === 1) { showToast("At least one question is required", "error"); return; }
    const updated = questions.filter((_, i) => i !== currentIndex);
    setQuestions(updated);
    setCurrentIndex(Math.min(currentIndex, updated.length - 1));
  };

  const validateAll = (): boolean => {
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.question.trim()) { showToast(`Question ${i + 1}: Question text is required`, "error"); setCurrentIndex(i); return false; }
      if (!q.option1.trim() || !q.option2.trim() || !q.option3.trim() || !q.option4.trim()) {
        showToast(`Question ${i + 1}: All 4 options are required`, "error"); setCurrentIndex(i); return false;
      }
      if (!q.correct_option) { showToast(`Question ${i + 1}: Please select the correct option`, "error"); setCurrentIndex(i); return false; }
    }
    return true;
  };

  const handleGoToPreview = () => {
    if (!validateAll()) return;
    navigate("/preview", {
      state: { testId, testDetails: effectiveTestDetails, questions },
    });
  };

  const handleSaveAndContinue = async () => {
    if (!validateAll()) return;
    setSaving(true);
    try {
      const payload = {
        questions: questions.map((q) => ({
          type: "mcq",
          question: q.question,
          option1: q.option1,
          option2: q.option2,
          option3: q.option3,
          option4: q.option4,
          correct_option: q.correct_option,
          subject: subjectName || subjectId,
          test_id: testId,
          ...(q.explanation && { explanation: q.explanation }),
          ...(q.difficulty && { difficulty: q.difficulty }),
          ...(q.topic_id && { topic_id: q.topic_id }),
          ...(q.sub_topic_id && { sub_topic_id: q.sub_topic_id }),
          ...(q.media_url && { media_url: q.media_url }),
        })),
      };

      const res = await API.post("/questions/bulk", payload);
      const createdQuestions = res.data.data || [];
      const previewQuestions = questions.map((q, index) => ({
        ...q,
        id: createdQuestions[index]?.id || q.id,
      }));

      // Link question IDs to the test; sending ids only, backend may ignore if key not required
      await API.put(`/tests/${testId}`, {
        questions: createdQuestions.map((q: any) => q.id),
        total_questions: createdQuestions.length,
        total_marks: createdQuestions.length * (correctMarks || 4),
      });

      showToast("Questions saved!");
      navigate("/preview", {
        state: { testId, testDetails: effectiveTestDetails, questions: previewQuestions, currentIndex: currentIndex },
      });
    } catch (error: any) {
      const errData = error?.response?.data;
      let msg = "Failed to save questions";
      if (Array.isArray(errData?.errors)) msg = errData.errors.map((e: any) => e.msg).join(", ");
      else if (errData?.message) msg = errData.message;
      showToast(msg, "error");
    } finally {
      setSaving(false);
    }
  };

  const typeLabel =
    type === "chapterwise" ? "Chapter Wise"
    : type === "pyq" ? "PYQ" : "Mock Test";

  const optionKeys = ["option1", "option2", "option3", "option4"] as const;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar questions={questions} currentIndex={currentIndex} onSelect={setCurrentIndex} />

      <div className="flex flex-col flex-1 overflow-hidden">
        <Topbar testType={typeLabel} onPublish={handleGoToPreview} />

        <main className="flex-1 overflow-y-auto p-6">

          {/* Test Banner */}
          <TestBanner 
            test={{
              type: effectiveTestDetails.type,
              difficulty: effectiveTestDetails.difficulty,
              name: effectiveTestDetails.testName,
              subject: effectiveTestDetails.subjectName,
              total_time: effectiveTestDetails.totalTime,
              total_questions: effectiveTestDetails.totalQuestions,
              total_marks: effectiveTestDetails.totalMarks,
            }} 
            topicNames={topicNames.length > 0 ? topicNames : effectiveTestDetails.topicNames} 
            subTopicNames={subTopicNames.length > 0 ? subTopicNames : effectiveTestDetails.subTopicNames} 
          />

          {/* Question Form */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm">

            {/* Question header */}
            <div className="flex items-center justify-between px-6 pt-6 pb-5 border-b border-gray-200">
              <p className="text-[13px] font-semibold text-gray-800">
                Question <span className="text-blue-600 font-bold">{currentIndex + 1}</span>
                <span className="text-gray-400 font-normal">/{totalQuestions || questions.length}</span>
              </p>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-1.5 text-[12px] text-blue-600 font-medium hover:text-blue-700 transition-colors">
                  <Plus size={15} /> MCQ
                </button>
                <button className="flex items-center gap-1.5 text-[12px] text-gray-500 hover:text-gray-700 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  CSV
                </button>
              </div>
            </div>

            <div className="px-6 py-6">
              {/* Toolbar */}
              <div className="flex items-center gap-0.5 mb-4 flex-wrap">
                {[{ l: "I", c: "italic" }, { l: "B", c: "font-bold" }, { l: "U", c: "underline" }, { l: "S", c: "line-through" }].map(({ l, c }) => (
                  <button key={l} className={`w-7 h-7 rounded text-[12.5px] text-gray-600 hover:bg-gray-100 flex items-center justify-center ${c}`}>{l}</button>
                ))}
                <div className="w-px h-5 bg-gray-200 mx-1" />
                {["≡", "≡", "≡"].map((a, i) => (
                  <button key={i} className="w-7 h-7 rounded hover:bg-gray-100 flex items-center justify-center text-gray-500 text-[13px]">{a}</button>
                ))}
                <div className="w-px h-5 bg-gray-200 mx-1" />
                <button className="w-7 h-7 rounded hover:bg-gray-100 flex items-center justify-center">
                  <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </button>
                <button className="w-7 h-7 rounded hover:bg-gray-100 flex items-center justify-center text-gray-500 text-[12px] font-mono">fx</button>
              </div>

              {/* Question textarea */}
              <div className="border border-gray-200 rounded-lg mb-6">
                <textarea
                  value={current.question}
                  onChange={(e) => updateCurrent("question", e.target.value)}
                  placeholder="Type here"
                  rows={5}
                  className="w-full px-4 py-3 text-[13px] text-gray-700 placeholder-gray-300 resize-none focus:outline-none focus:ring-1 focus:ring-blue-500 rounded-lg bg-white"
                />
              </div>

              {/* Options */}
              <p className="text-[12px] font-semibold text-gray-700 mb-4">Type the options below</p>
              <div className="flex flex-col border border-gray-200 rounded-lg overflow-hidden mb-6">
                {optionKeys.map((opt, i) => (
                  <div key={opt}
                    className={["flex items-center gap-3 px-4 py-3", i < 3 ? "border-b border-gray-100" : ""].join(" ")}>
                    <input
                      type="radio"
                      name={`correct_${currentIndex}`}
                      checked={current.correct_option === opt}
                      onChange={() => updateCurrent("correct_option", opt)}
                      className="w-4 h-4 accent-blue-600 shrink-0 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={current[opt]}
                      onChange={(e) => updateCurrent(opt, e.target.value)}
                      placeholder="Type Option here"
                      className="flex-1 text-[12.5px] text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-transparent"
                    />
                    <button onClick={() => updateCurrent(opt, "")} className="text-gray-300 hover:text-red-500 shrink-0 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Optional Fields */}
              

              {/* Bottom buttons */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
                <div className="flex items-center gap-2.5">
                  <button onClick={addQuestion}
                    className="flex items-center gap-2 px-5 py-2.5 border border-blue-600 text-blue-600 rounded-lg text-[12.5px] font-semibold hover:bg-blue-50 transition-colors">
                    <Plus size={16} /> Add Another Question
                  </button>
                  {questions.length > 1 && (
                    <button onClick={deleteCurrentQuestion}
                      className="flex items-center gap-2 px-5 py-2.5 border border-red-300 text-red-500 rounded-lg text-[12.5px] font-semibold hover:bg-red-50 transition-colors">
                      <Trash2 size={16} /> Delete Question
                    </button>
                  )}
                </div>
                <button onClick={handleSaveAndContinue} disabled={saving}
                  className="px-7 py-2.5 bg-blue-600 text-white rounded-lg text-[13px] font-semibold hover:bg-blue-700 transition-colors disabled:opacity-60">
                  {saving ? "Saving..." : "Save & Continue"}
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default AddQuestions;