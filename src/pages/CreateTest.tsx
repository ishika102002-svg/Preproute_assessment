import { useState, useEffect } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { TrendingUp, ClipboardList, CalendarDays } from "lucide-react";
import API from "../api/axios";
import Select from "react-select";
import { ChevronUp, ChevronDown } from "lucide-react";
import { useTest } from "../context/TestContext";

type TabType = "Chapter Wise" | "PYQ" | "Mock Test";
type DifficultyType = "Easy" | "Medium" | "Difficult";

// ======================
// Sidebar
// ======================
const Sidebar = ({ active }: { active: string }) => {
  const links = [
    {
      label: "Dashboard",
      href: "/dashboard",
      icon: <TrendingUp size={18} />,
    },
    {
      label: "Test Creation",
      href: "/test-creation",
      icon: <ClipboardList size={18} />,
    },
    {
      label: "Test Tracking",
      href: "/test-tracking",
      icon: <CalendarDays size={18} />,
    },
  ];

  return (
    <aside className="w-[200px] min-h-screen bg-white border-r border-gray-200 flex flex-col shrink-0">
      <div className="px-5 pt-5 pb-7">
        <img
          src="/company.jpg"
          alt="PrepRoute"
          className="h-10 w-auto object-contain"
        />
      </div>

      <nav className="flex flex-col px-3 gap-1">
        {links.map(({ label, href, icon }) => {
          const isActive = active === label;

          return (
            <a
              key={label}
              href={href}
              className={[
                "flex items-center gap-3 px-3 py-[10px] rounded-lg text-[13.5px] font-medium transition-colors no-underline",
                isActive
                  ? "bg-blue-50 text-blue-600 border-l-[3px] border-blue-600 pl-[10px]"
                  : "text-gray-500 hover:bg-gray-50 border-l-[3px] border-transparent",
              ].join(" ")}
            >
              <span className={isActive ? "text-blue-600" : "text-gray-400"}>
                {icon}
              </span>
              {label}
            </a>
          );
        })}
      </nav>
    </aside>
  );
};

// ======================
// Topbar
// ======================
const Topbar = ({ crumbs }: { crumbs: string[] }) => (
  <header className="h-[60px] bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0">
    <nav className="flex items-center gap-1.5 text-[13px]">
      {crumbs.map((c, i) => (
        <span key={c} className="flex items-center gap-1.5">
          {i > 0 && <span className="text-gray-300">/</span>}
          <span
            className={
              i === crumbs.length - 1
                ? "text-gray-800 font-semibold"
                : "text-gray-400"
            }
          >
            {c}
          </span>
        </span>
      ))}
    </nav>

    <div className="flex items-center gap-3">
      <button className="relative w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-50">
        <svg
          className="w-[18px] h-[18px] text-gray-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
          />
        </svg>

        <span className="absolute top-[7px] right-[7px] w-2 h-2 bg-green-400 rounded-full border border-white" />
      </button>

      <div className="flex items-center gap-2.5 cursor-pointer">
        <div className="w-9 h-9 rounded-full bg-amber-400 flex items-center justify-center text-white font-bold text-sm shrink-0">
          AW
        </div>
        <div className="leading-tight">
          <p className="text-[13px] font-semibold text-gray-800">Alex Wando</p>
          <p className="text-[11px] text-gray-400">Admin</p>
        </div>
        <svg
          className="w-4 h-4 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </div>
  </header>
);

// ======================
// Dropdown
// ======================
const Dropdown = ({
  placeholder,
  options,
  value,
  onChange,
}: {
  placeholder: string;
  options: { id: string; name: string }[];
  value: string;
  onChange: (v: string) => void;
}) => (
  <div className="relative">
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`w-full h-[46px] border border-gray-300 rounded-xl px-3.5 pr-10 appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
        !value ? "text-gray-400" : "text-gray-800"
      }`}
    >
      <option value="" disabled hidden>
        {placeholder}
      </option>

      {options.map((item) => (
        <option key={item.id} value={item.id} className="text-gray-800">
          {item.name}
        </option>
      ))}
    </select>

    <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
      <svg
        className="w-4 h-4 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 9l-7 7-7-7"
        />
      </svg>
    </div>
  </div>
);

// ======================
// Spinner Input
// ======================
const SpinnerInput = ({
  value,
  onChange,
  min,
  max,
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}) => (
  <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden bg-white h-[46px] w-[140px]">
    <span className="flex-1 px-3.5 text-[13.5px] text-gray-700 select-none">
      {value >= 0 ? `+${value}` : value}
    </span>
    <div className="flex flex-col border-l border-gray-300 h-full">
      <button
        type="button"
        onClick={() => {
          const next = value + 1;
          if (max !== undefined && next > max) return;
          onChange(next);
        }}
        className="flex-1 px-2.5 flex items-center justify-center hover:bg-gray-50 text-gray-400 transition-colors"
      >
        <svg className="w-2.5 h-2.5" viewBox="0 0 10 6" fill="currentColor">
          <path d="M5 0L10 6H0L5 0Z" />
        </svg>
      </button>
      <div className="border-t border-gray-300" />
      <button
        type="button"
        onClick={() => {
          const next = value - 1;
          if (min !== undefined && next < min) return;
          onChange(next);
        }}
        className="flex-1 px-2.5 flex items-center justify-center hover:bg-gray-50 text-gray-400 transition-colors"
      >
        <svg className="w-2.5 h-2.5" viewBox="0 0 10 6" fill="currentColor">
          <path d="M5 6L0 0H10L5 6Z" />
        </svg>
      </button>
    </div>
  </div>
);


// ======================
// Helper: tab → API type string
// ======================
const tabToType = (tab: TabType): string => {
  if (tab === "Chapter Wise") return "chapterwise";
  if (tab === "PYQ") return "pyq";
  return "mock"; // or "mock" depending on backend
};

// ======================
// Create Test Page
// ======================
const CreateTest = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const { setTestDetails } = useTest();

  const editTest = location.state?.test;
  const isEditMode = Boolean(id);

  const [activeTab, setActiveTab] = useState<TabType>("Chapter Wise");

  const [subjects, setSubjects] = useState<any[]>([]);
  const [topics, setTopics] = useState<any[]>([]);
  const [subTopics, setSubTopics] = useState<any[]>([]);

  const [subject, setSubject] = useState("");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [selectedSubTopics, setSelectedSubTopics] = useState<string[]>([]);

  const [testName, setTestName] = useState("");
  const [duration, setDuration] = useState("");
  const [difficulty, setDifficulty] = useState<DifficultyType>("Easy");

  const [wrongAnswer, setWrongAnswer] = useState(-1);
  const [unattempted, setUnattempted] = useState(0);
  // API docs default is 4
  const [correctAnswer, setCorrectAnswer] = useState(4);

  const [noOfQuestions, setNoOfQuestions] = useState("");

  useEffect(() => {
    fetchSubjects();
  }, []);

  useEffect(() => {
    if (!id) return;

    const fetchTest = async () => {
      try {
        const res = await API.get(`/tests/${id}`);
        const test = res.data.data;

        setTestName(test.name || "");
        setDuration(String(test.total_time || ""));
        setNoOfQuestions(String(test.total_questions || ""));
        setSubject(test.subject || "");
        setSelectedTopics(test.topics || []);
        setSelectedSubTopics(test.sub_topics || []);
        setCorrectAnswer(test.correct_marks ?? 5);
        setWrongAnswer(test.wrong_marks ?? -1);
        setUnattempted(test.unattempt_marks ?? 0);
        setDifficulty(test.difficulty || "Easy");
      } catch (err) {
        console.error(err);
      }
    };

    fetchTest();
  }, [id]);

  const fetchSubjects = async () => {
    try {
      const res = await API.get("/subjects");
      setSubjects(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (subject) {
      fetchTopics(subject);
    }
  }, [subject]);

  const fetchTopics = async (subjectId: string) => {
    try {
      const res = await API.get(`/topics/subject/${subjectId}`);
      setTopics(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (selectedTopics.length > 0) {
      fetchSubTopics(selectedTopics);
    } else {
      // Clear subtopics when no topics selected — don't fire API with empty array
      setSubTopics([]);
      setSelectedSubTopics([]);
    }
  }, [selectedTopics]);

  const fetchSubTopics = async (topicIds: string[]) => {
    if (!topicIds || topicIds.length === 0) return;
    try {
      const res = await API.post("/sub-topics/multi-topics", {
        topicIds,
      });
      setSubTopics(res.data.data || []);
    } catch (err) {
      console.error("fetchSubTopics error:", err);
    }
  };

  const totalMarks =
    noOfQuestions && !isNaN(Number(noOfQuestions))
      ? String(Number(noOfQuestions) * correctAnswer)
      : "";

  useEffect(() => {
    if (!isEditMode || !editTest || subjects.length === 0) return;

    const loadEditData = async () => {
      try {
        setTestName(editTest.name || "");
        setDuration(String(editTest.total_time || ""));
        setNoOfQuestions(String(editTest.total_questions || ""));
        setCorrectAnswer(editTest.correct_marks ?? 5);
        setWrongAnswer(editTest.wrong_marks ?? -1);
        setUnattempted(editTest.unattempt_marks ?? 0);

        if (editTest.difficulty) {
          const diff =
            editTest.difficulty.charAt(0).toUpperCase() +
            editTest.difficulty.slice(1).toLowerCase();
          setDifficulty(diff as DifficultyType);
        }

        // Map API type back to tab label
        if (editTest.type === "chapterwise") {
          setActiveTab("Chapter Wise");
        } else if (editTest.type === "pyq") {
          setActiveTab("PYQ");
        } else {
          setActiveTab("Mock Test");
        }

        const subjectObj = subjects.find((s) => s.name === editTest.subject);
        if (!subjectObj) return;
        setSubject(subjectObj.id);

        const topicRes = await API.get(`/topics/subject/${subjectObj.id}`);
        const topicList = topicRes.data.data || [];
        setTopics(topicList);

        const topicIds = topicList
          .filter((t: any) => editTest.topics?.includes(t.name))
          .map((t: any) => t.id);
        setSelectedTopics(topicIds);

        if (topicIds.length > 0) {
          const subRes = await API.post("/sub-topics/multi-topics", {
            topicIds: topicIds.filter(Boolean),
          });
          const subList = subRes.data.data || [];
          setSubTopics(subList);

          const subIds = subList
            .filter((s: any) => editTest.sub_topics?.includes(s.name))
            .map((s: any) => s.id);
          setSelectedSubTopics(subIds);
        }
      } catch (err) {
        console.error(err);
      }
    };

    loadEditData();
  }, [editTest, isEditMode, subjects]);

  // Full validation for Next (all required fields)
  const validateForm = () => {
    if (!testName.trim()) {
      alert("Test Name is required");
      return false;
    }
    if (!subject) {
      alert("Please select Subject");
      return false;
    }
    if (selectedTopics.length === 0) {
      alert("Please select at least one Topic");
      return false;
    }
    if (!duration) {
      alert("Please enter Total Time");
      return false;
    }
    if (!noOfQuestions) {
      alert("Please enter Total Questions");
      return false;
    }
    return true;
  };

  // Minimal validation for draft — only test name required
  const validateDraft = () => {
    if (!testName.trim()) {
      alert("Please enter a Test Name to save as draft");
      return false;
    }
    return true;
  };

  // Build payload — draft allows empty numeric fields so guard with || 0
 const buildPayload = (status: string | null) => ({
  name: testName.trim(),
  type: tabToType(activeTab),

  subject: subject,

  topics: selectedTopics,
  sub_topics: selectedSubTopics,

  correct_marks: correctAnswer,
  wrong_marks: wrongAnswer,
  unattempt_marks: unattempted,

  difficulty: difficulty.toLowerCase(),

  total_time: Number(duration) || 0,
  total_marks:
    noOfQuestions && correctAnswer
      ? Number(noOfQuestions) * correctAnswer
      : 0,
  total_questions: Number(noOfQuestions) || 0,

  // 🔥 FIX HERE
  status: status ?? "draft",
});

  const saveDraft = async () => {
    if (!validateDraft()) return;

    try {
      const payload = buildPayload("draft");
      console.log("Draft payload being sent:", JSON.stringify(payload, null, 2));

      let res;
      if (isEditMode) {
        res = await API.put(`/tests/${id}`, payload);
      } else {
        res = await API.post("/tests", payload);
      }

      console.log("Draft response:", res.data);
      alert(isEditMode ? "Test updated as draft" : "Draft saved successfully");
    } catch (error: any) {
      const errData = error?.response?.data;
      console.error("Draft save error - Status:", error?.response?.status);
      console.error("Draft save error - Body:", JSON.stringify(errData, null, 2));
      const msg = errData?.message || errData?.error || JSON.stringify(errData) || "Unknown error";
      alert("Failed to save draft: " + msg);
    }
  };

  const handleNext = async () => {
    if (!validateForm()) return;

    try {
      const payload = buildPayload(null);

      let res;

      if (isEditMode) {
        res = await API.put(`/tests/${id}`, payload);
      } else {
        res = await API.post("/tests", payload);
      }

      const createdTest = res.data.data;
      
      // Get topic names for display
      const topicNames = topics
        .filter(t => selectedTopics.includes(t.id))
        .map(t => t.name);
      
      // Get subtopic names for display
      const subTopicNames = subTopics
        .filter(s => selectedSubTopics.includes(s.id))
        .map(s => s.name);

      // Get subject name
      const subjectName = subjects.find(s => s.id === subject)?.name || "";

      // Save to context for persistence across navigation and refresh
      setTestDetails({
        testId: createdTest.id,
        testName,
        subjectId: subject,
        subjectName,
        topics: selectedTopics,
        topicNames,
        subTopics: selectedSubTopics,
        subTopicNames,
        totalQuestions: Number(noOfQuestions),
        totalTime: Number(duration),
        totalMarks: Number(noOfQuestions) * correctAnswer,
        difficulty: difficulty.toLowerCase(),
        type: tabToType(activeTab),
        correctMarks: correctAnswer,
        wrongMarks: wrongAnswer,
        unattemptMarks: unattempted,
      });

      navigate("/test-creation/questions");
    } catch (error: any) {
      console.log("STATUS:", error?.response?.status);
      console.log("FULL ERROR:", JSON.stringify(error?.response?.data, null, 2));

      const errors = error?.response?.data?.errors;

      if (errors?.length) {
        console.log("VALIDATION ERRORS:");
        errors.forEach((e: any, i: number) => {
          console.log(`${i + 1}.`, e.message || e);
        });
      }

      alert(
        error?.response?.data?.message ||
        "Validation failed"
      );
    }
  };

  const fieldLabel = (text: string) => (
  <p className="text-[15px] font-semibold mb-2 text-gray-800">
    {text}
  </p>
);

  return (
    <div className="flex min-h-screen bg-[#F3F4F6]">
      <Sidebar active="Test Creation" />

      <div className="flex flex-col flex-1 overflow-hidden">
        <Topbar
          crumbs={[
            "Test Creation",
            isEditMode ? "Edit Test" : "Create Test",
            activeTab,
          ]}
        />

        <main className="flex-1 overflow-y-auto p-8 bg-white">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">

            {/* Tabs */}
            <div className="flex gap-2 mb-8">
              {(["Chapter Wise", "PYQ", "Mock Test"] as TabType[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2 rounded-lg text-[13.5px] border transition-colors ${
                    activeTab === tab
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-x-10 gap-y-5">

              {/* Subject */}
              <div>
                {fieldLabel("Subject")}
                <Dropdown
                  placeholder="Choose from Drop-down"
                  options={subjects}
                  value={subject}
                  onChange={(value) => {
                    setSubject(value);
                    setSelectedTopics([]);
                    setSelectedSubTopics([]);
                  }}
                />
              </div>

              {/* Test Name */}
              <div>
                {fieldLabel("Name of Test")}
                <input
                  type="text"
                  value={testName}
                  onChange={(e) => setTestName(e.target.value)}
                  placeholder="Enter name of Test"
                  className="w-full h-[46px] border border-gray-300 rounded-xl px-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Topic */}
              <div>
                {fieldLabel("Topic")}
                <Select
                  isMulti
                  options={topics.map((t) => ({
                    value: t.id,
                    label: t.name,
                  }))}
                  value={topics
                    .filter((t) => selectedTopics.includes(t.id))
                    .map((t) => ({ value: t.id, label: t.name }))}
                  onChange={(selected) => {
                    setSelectedTopics(selected.map((item) => item.value));
                    setSelectedSubTopics([]);
                  }}
                  placeholder="Choose from Drop-down"
                  className="text-sm w-full"
classNamePrefix="select"
styles={{
  control: (base) => ({
    ...base,
    minHeight: "46px",
    borderRadius: "12px",
  }),
}}
                  
                />
              </div>

              {/* Sub Topic */}
              <div>
                {fieldLabel("Sub Topic")}
                <Select
                  isMulti
                  options={subTopics.map((s) => ({
                    value: s.id,
                    label: s.name,
                  }))}
                  value={subTopics
                    .filter((s) => selectedSubTopics.includes(s.id))
                    .map((s) => ({ value: s.id, label: s.name }))}
                  onChange={(selected) =>
                    setSelectedSubTopics(selected.map((item) => item.value))
                  }
                  placeholder="Choose from Drop-down"
                  className="text-sm w-full"
classNamePrefix="select"
styles={{
  control: (base) => ({
    ...base,
    minHeight: "46px",
    borderRadius: "12px",
  }),
}}
                />
              </div>

              {/* Duration — label matches Figma: "Duration (Minutes)" */}
              <div>
                {fieldLabel("Duration (Minutes)")}
                <input
                  type="number"
                  value={duration}
                  placeholder="Enter the time"
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full h-[46px] border border-gray-300 rounded-xl px-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Difficulty — label matches Figma: "Test Difficulty Level" */}
              {/* Difficulty — label */}
<div>
  {fieldLabel("Test Difficulty Level")}

  <div className="flex gap-10 mt-4">
    {(["Easy", "Medium", "Difficult"] as DifficultyType[]).map((level) => (
      <label
        key={level}
        className="flex items-center gap-3 cursor-pointer"
      >
        <input
          type="radio"
          checked={difficulty === level}
          onChange={() => setDifficulty(level)}
          className="accent-blue-600 scale-110"
        />

        <span className="text-[16px] font-medium text-gray-800">
          {level}
        </span>
      </label>
    ))}
  </div>
</div>
              {/* Marking Scheme — full width */}
              {/* Marking Scheme — full width */}
<div className="col-span-2">
  <p className="text-[16px] font-semibold text-gray-800 mb-5">
    Marking Scheme:
  </p>

  <div className="flex items-end gap-8 flex-wrap">
    <div>
      <p className="text-[14px] font-medium text-gray-700 mb-2">
        Wrong Answer
      </p>
      <SpinnerInput
        value={wrongAnswer}
        onChange={setWrongAnswer}
        max={0}
      />
    </div>

    <div>
      <p className="text-[14px] font-medium text-gray-700 mb-2">
        Unattempted
      </p>
      <SpinnerInput
        value={unattempted}
        onChange={setUnattempted}
        min={0}
        max={0}
      />
    </div>

    <div>
      <p className="text-[14px] font-medium text-gray-700 mb-2">
        Correct Answer
      </p>
      <SpinnerInput
        value={correctAnswer}
        onChange={setCorrectAnswer}
        min={1}
      />
    </div>

    <div>
      <p className="text-[14px] font-medium text-gray-700 mb-2">
        No of Questions
      </p>
      <input
        type="number"
        placeholder="Ex: 250"
        value={noOfQuestions}
        min={1}
        onChange={(e) => setNoOfQuestions(e.target.value)}
        className="w-[155px] h-[46px] border border-gray-300 rounded-xl px-3.5 text-[14px] text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    <div>
      <p className="text-[14px] font-medium text-gray-500 mb-2">
        Total Marks
      </p>
      <input
        type="text"
        readOnly
        value={totalMarks}
        className="w-[155px] h-[46px] border border-gray-200 rounded-xl px-3.5 text-[14px] text-gray-500 bg-gray-50 cursor-not-allowed"
      />
    </div>
  </div>
</div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3 mt-10">
              <button
                onClick={saveDraft}
                className="px-8 py-2.5 rounded-xl border border-blue-400 text-blue-500 hover:bg-gray-50 transition-colors"
              >
                Save as Draft
              </button>

              <button
                onClick={() => navigate(-1)}
                className="px-8 py-2.5 rounded-xl border border-blue-100 text-blue-600 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>

              <button
                onClick={handleNext}
                className="px-10 py-2.5 rounded-xl bg-blue-400 text-white hover:bg-blue-500 transition-colors"
              >
                Next: Add Questions
              </button>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
};

export default CreateTest;