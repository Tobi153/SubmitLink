import { useState, useEffect, useCallback } from "react";
import { getCourses, deleteCourse } from "../services/courseService";
import { useAuth } from "../context/AuthContext";

export function useCourses() {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [courses, setCourses]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCourses();
      setCourses(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Only fetch once auth is resolved and user is authenticated
  useEffect(() => {
    if (authLoading) return;
    if (!isAuthenticated) { setLoading(false); return; }
    fetch();
  }, [authLoading, isAuthenticated, fetch]);

  const remove = useCallback(async (courseId) => {
    await deleteCourse(courseId);
    setCourses((prev) => prev.filter((c) => c.id !== courseId));
  }, []);

  return { courses, loading: loading || authLoading, error, refetch: fetch, remove };
}
