import { useEffect, useState } from "react";
import { isUser } from "@/lib/isUser";

function useUserDetail(id, token) {
  const [result, setResult] = useState({ id: null, user: null, error: null });

  useEffect(() => {
    const controller = new AbortController();

    fetch(`https://fakestoreapi.com/users/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: controller.signal
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch user details.");
        }
        return response.json();
      })
      .then((user) => {
        if (!isUser(user)) {
          throw new Error("Invalid user data.");
        }

        if (!controller.signal.aborted) {
          setResult({ id, user, error: null });
        }
      })
      .catch((error) => {
        if (controller.signal.aborted) {
          return;
        }

        console.error("Failed to load user details:", error);
        setResult({
          id,
          user: null,
          error: "Failed to load user details. Please try again."
        });
      });

    return () => controller.abort();
  }, [id, token]);

  const loading = result.id !== id;
  const error = loading ? null : result.error;
  const user = loading || error ? null : result.user;

  return { loading, error, user };
}

export default useUserDetail;
