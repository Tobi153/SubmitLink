import AssignmentManagerCard from "../../components/AssignmentManagerCard";

import { mockAssignments } from "../../data/mockAssignments";
import { useParams } from "react-router-dom";
import { Plus } from "lucide-react";

export default function CourseAssignment() {
  const { courseId } = useParams();

  return (
    <div
      className="
      w-[90%]
      mx-auto
      pb-20
    "
    >
      <div className="mt-6 mb-6">
        <p
          className="
          text-sm
          text-gray-500
          mb-1
        "
        >
          ARCH101
        </p>

        <h1
          className="
          text-2xl
          font-bold
        "
        >
          Assignment Manager
        </h1>

        <p
          className="
          text-gray-500
          text-sm
        "
        >
          Manage submissions and curriculum for Modern Architecture.
        </p>
      </div>

      {/* Create Assignment Button */}

      <button
        className="
        w-full
        bg-sapphire
        text-white
        py-3
        rounded-lg
        font-medium
        flex
        items-center
        justify-center
        gap-2
        mb-6
      "
      >
        <Plus size={18} />
        Create Assignment
      </button>

      {/* Assignment List */}

      <div className="space-y-5">
        {mockAssignments.map((assignment, index) => (
          <AssignmentManagerCard key={index} {...assignment} />
        ))}
      </div>

      {/* Pagination */}

      <div
        className="
        flex
        justify-between
        items-center
        mt-8
        text-sm
        text-gray-500
      "
      >
        <span>Showing 3 of 12 assignments</span>

        <div className="flex gap-3">
          <button>Previous</button>

          <button
            className="
            bg-gray-200
            px-3
            py-1
            rounded
          "
          >
            1
          </button>

          <button>2</button>

          <button>Next</button>
        </div>
      </div>
    </div>
  );
}
