import { createBrowserRouter, Navigate } from "react-router-dom";

// Layouts & guards
import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import ProtectedRoute from "../components/ProtectedRoute";

// Auth pages
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";

// Dashboard pages
import Dashboard from "../pages/dashboard/Dashboard";
import Courses from "../pages/dashboard/Courses";
import CreateCourse from "../pages/dashboard/CreateCourse";
import Assignments from "../pages/dashboard/Assignments";
import CreateAssignment from "../pages/dashboard/CreateAssignment";
import CourseAssignments from "../pages/dashboard/CourseAssignments";

// Student page (public — no auth)
import SubmitAssignment from "../pages/student/SubmitAssignment";

export const router = createBrowserRouter([
  // ── Public student submission page ──────────────────────────────────────────
  {
    path: "/submit/:token",
    element: <SubmitAssignment />,
  },

  // ── Auth routes ──────────────────────────────────────────────────────────────
  {
    element: <AuthLayout />,
    children: [
      { path: "/login",  element: <Login /> },
      { path: "/signup", element: <Signup /> },
    ],
  },

  // ── Protected dashboard routes ───────────────────────────────────────────────
  {
    element: <ProtectedRoute />,          // auth guard
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { path: "/",                                  element: <Dashboard /> },
          { path: "/courses",                           element: <Courses /> },
          { path: "/create-course",                     element: <CreateCourse /> },
          { path: "/courses/:courseId/assignments",     element: <CourseAssignments /> },
          { path: "/assignments",                       element: <Assignments /> },
          { path: "/create-assignment",                 element: <CreateAssignment /> },
        ],
      },
    ],
  },

  // Catch-all
  { path: "*", element: <Navigate to="/login" replace /> },
]);
