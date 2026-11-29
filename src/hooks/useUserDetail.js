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
          throw new Error("Gagal mengambil detail pengguna.");
        }
        return response.json();
      })
      .then((user) => {
        if (!isUser(user)) {
          throw new Error("Data pengguna tidak valid.");
        }

        if (!controller.signal.aborted) {
          setResult({ id, user, error: null });
        }
      })
      .catch((error) => {
        if (controller.signal.aborted) {
          return;
        }

        console.error("Gagal memuat detail pengguna:", error);
        setResult({
          id,
          user: null,
          error: "Gagal memuat detail pengguna. Silakan coba lagi."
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
