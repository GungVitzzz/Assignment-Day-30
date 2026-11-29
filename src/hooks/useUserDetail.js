import { useEffect, useState } from "react";
import { fetchJson } from "@/lib/fetchJson";
import { isUser } from "@/lib/isUser";

function useUserDetail(id, token) {
  const [result, setResult] = useState({ id: null, user: null, error: null });

  useEffect(() => {
    const controller = new AbortController();

    fetchJson(
      `https://fakestoreapi.com/users/${id}`,
      {
        headers: { Authorization: `Bearer ${token}` },
        signal: controller.signal
      },
      "Failed to fetch user details."
    )
      .then((user) => {
        if (controller.signal.aborted) return;
        if (!isUser(user)) {
          throw new Error("Invalid user data.");
        }

        setResult({ id, user, error: null });
      })
      .catch((error) => {
        if (controller.signal.aborted) return;

        console.error("Failed to load user details:", error);
        setResult({
          id,
          user: null,
          error: "Failed to load user details. Please try again."
        });
      });

    return () => controller.abort();
  }, [id, token]);

  // A result for a different id is stale, so treat it as still loading.
  const isCurrent = result.id === id;

  return {
    loading: !isCurrent,
    error: isCurrent ? result.error : null,
    user: isCurrent ? result.user : null
  };
}

export default useUserDetail;
