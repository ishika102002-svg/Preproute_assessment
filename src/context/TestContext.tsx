import { createContext, useContext, useState, useEffect, ReactNode } from "react";

// Test details interface
export interface TestDetails {
  testId: string;
  testName: string;
  subjectId: string;
  subjectName: string;
  topics: string[];
  topicNames: string[];
  subTopics: string[];
  subTopicNames: string[];
  totalQuestions: number;
  totalTime: number;
  totalMarks: number;
  difficulty: string;
  type: string;
  correctMarks: number;
  wrongMarks: number;
  unattemptMarks: number;
}

interface TestContextType {
  testDetails: TestDetails | null;
  setTestDetails: (details: TestDetails) => void;
  clearTestDetails: () => void;
}

const TestContext = createContext<TestContextType | undefined>(undefined);

export function TestProvider({ children }: { children: ReactNode }) {
  const [testDetails, setTestDetailsState] = useState<TestDetails | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("testDetails");
      if (stored) {
        setTestDetailsState(JSON.parse(stored));
      }
    } catch (err) {
      console.error("Failed to load test details from localStorage:", err);
    }
  }, []);

  // Save to localStorage whenever test details change
  useEffect(() => {
    if (testDetails) {
      try {
        localStorage.setItem("testDetails", JSON.stringify(testDetails));
      } catch (err) {
        console.error("Failed to save test details to localStorage:", err);
      }
    }
  }, [testDetails]);

  const setTestDetails = (details: TestDetails) => {
    setTestDetailsState(details);
  };

  const clearTestDetails = () => {
    setTestDetailsState(null);
    try {
      localStorage.removeItem("testDetails");
    } catch (err) {
      console.error("Failed to clear localStorage:", err);
    }
  };

  return (
    <TestContext.Provider value={{ testDetails, setTestDetails, clearTestDetails }}>
      {children}
    </TestContext.Provider>
  );
}

export function useTest() {
  const context = useContext(TestContext);
  if (!context) {
    throw new Error("useTest must be used within a TestProvider");
  }
  return context;
}
