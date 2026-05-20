import { BrowserRouter, Routes, Route } from "react-router-dom";
import SubmitAssignment from "../pages/student/SubmitAssignment";
import LecturerLogin from "../pages/auth/LecturerLogin";
import Dashboard from "../pages/dashboard/Dashboard";
import Assignments from "../pages/dashboard/Assignments";
import Courses from "../pages/dashboard/Courses";
import CreateAssignment from "../pages/dashboard/CreateAssignment";
import CreateCourse from "../pages/dashboard/CreateCourse";
import LecturerSignUp from "../pages/auth/LecturerSignUp";
import CourseAssignment from "../pages/dashboard/CreateAssignment";
// import {useParams}
export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth/login" element={<LecturerLogin />} />
        <Route path="/auth/signup" element={<LecturerSignUp />} />
        <Route path="/" element={<Dashboard />} />
        <Route path="/assignments" element={<Assignments />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/create-assignment" element={<CreateAssignment />} />
        <Route path="/create-course" element={<CreateCourse />} />
        <Route path="/course-assignment" element={<CourseAssignment />} />

        <Route path="/submit/:token" element={<SubmitAssignment />} />
      </Routes>
    </BrowserRouter>
  );
}
