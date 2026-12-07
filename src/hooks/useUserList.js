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
    let ignore = false;

    async function load() {
      try {
        const data = await fetchJson(
          usersUrl,
          { headers: { Authorization: `Bearer ${token}` } },
          "Failed to fetch user list."
        );
        if (ignore) return;

        if (!Array.isArray(data) || !data.every(isUser)) {
          throw new Error("Invalid user data.");
        }
        setUsers(data);
      } catch (error) {
        if (ignore) return;

        console.error("Failed to load users:", error);
        setError("Failed to load user list. Please log in again.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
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
