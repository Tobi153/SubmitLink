import { useState, useEffect, useCallback } from "react";
import {
  getAssignmentsByCourse,
  getAllAssignments,
  toggleAssignmentPublished,
  deleteAssignment,
} from "../services/assignmentService";
import { useAuth } from "../context/AuthContext";

export function useAssignments(courseId = null) {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = courseId
        ? await getAssignmentsByCourse(courseId)
        : await getAllAssignments(user?.id); // pass lecturerId for explicit filter
      setAssignments(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [courseId, user?.id]);

  // Only fetch once auth is resolved and user is authenticated
  useEffect(() => {
    if (authLoading) return;
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }
    fetch();
  }, [authLoading, isAuthenticated, fetch]);

  const toggle = useCallback(async (assignmentId, currentStatus) => {
    const updated = await toggleAssignmentPublished(
      assignmentId,
      currentStatus,
    );
    setAssignments((prev) =>
      prev.map((a) => (a.id === assignmentId ? { ...a, ...updated } : a)),
    );
  }, []);

  const remove = useCallback(async (assignmentId) => {
    await deleteAssignment(assignmentId);
    setAssignments((prev) => prev.filter((a) => a.id !== assignmentId));
  }, []);

  return {
    assignments,
    loading: loading || authLoading,
    error,
    refetch: fetch,
    toggle,
    remove,
  };
}
