import { useEffect, useState } from "react";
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

    fetch(usersUrl, {
      headers: { Authorization: `Bearer ${token}` },
      signal: controller.signal
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch user list.");
        }
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data) || !data.every(isUser)) {
          throw new Error("Invalid user data.");
        }

        setUsers(data);
      })
      .catch((error) => {
        if (controller.signal.aborted) {
          return;
        }

        console.error("Failed to load user:", error);
        setError("Failed to load user list. Please log in again.");
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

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
