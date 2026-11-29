import { useEffect, useState } from "react";
import { fetchJson } from "@/lib/fetchJson";
import { isUser } from "@/lib/isUser";

const usersUrl = "https://fakestoreapi.com/users";
const usersPerPage = 6;

function useUserList(token) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function load() {
      try {
        const data = await fetchJson(
          usersUrl,
          { headers: { Authorization: `Bearer ${token}` }, signal },
          "Failed to fetch user list."
        );
        if (signal.aborted) return;

        if (!Array.isArray(data) || !data.every(isUser)) {
          throw new Error("Invalid user data.");
        }
        setUsers(data);
      } catch (error) {
        if (signal.aborted) return;

        console.error("Failed to load users:", error);
        setError("Failed to load user list. Please log in again.");
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [token]);

  const totalPages = Math.ceil(users.length / usersPerPage);
  const paginatedUsers = users.slice(
    (currentPage - 1) * usersPerPage,
    currentPage * usersPerPage
  );

  return {
    users,
    paginatedUsers,
    loading,
    error,
    currentPage,
    totalPages,
    setCurrentPage
  };
}

export default useUserList;
