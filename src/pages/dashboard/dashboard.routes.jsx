import Dashboard from "./Dashboard";
import CreateAssignment from "./CreateAssignment";
import CreateCourse from "./CreateCourse";
import Assignments from "./Assignments";
import Courses from "./Courses";
import CourseAssignment from "./CourseAssignment";

export const dashboardRoutes = [
  {
    index: true,
    element: <Dashboard />,
  },
  {
    path: "create-assignment",
    element: <CreateAssignment />,
  },
  {
    path: "create-course",
    element: <CreateCourse />,
  },
  {
    path: "assignments",
    element: <Assignments />,
  },
  {
    path: "courses/:courseId/assignments",
    element: <CourseAssignment />,
  },
  {
    path: "courses",
    element: <Courses />,
  },
];
