import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import CreateTest from "../pages/CreateTest";
import AddQuestions from "../pages/AddQuestions";
import PreviewPublish from "../pages/PreviewPublish";


function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/test-creation" element={<CreateTest />} />
        {/* Edit */}
  <Route path="/test-creation/edit/:id" element={<CreateTest />} />

         <Route
    path="/test-creation/questions"
    element={<AddQuestions />}
  />

  

        <Route path="/preview" element={<PreviewPublish />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;