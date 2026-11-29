import { useEffect, useState } from "react";
import { fetchJson } from "@/lib/fetchJson";
import { isProduct } from "@/lib/isProduct";

function useProductDetail(id) {
  const [result, setResult] = useState({
    id: null,
    product: null,
    error: null
  });

  useEffect(() => {
    const controller = new AbortController();

    fetchJson(
      `https://fakestoreapi.com/products/${id}`,
      { signal: controller.signal },
      "Failed to fetch product data."
    )
      .then((data) => {
        if (controller.signal.aborted) return;
        if (!isProduct(data)) {
          throw new Error("Invalid product data.");
        }

        setResult({ id, product: data, error: null });
      })
      .catch((error) => {
        if (controller.signal.aborted) return;

        console.error("Failed to fetch product data:", error);
        setResult({
          id,
          product: null,
          error: "Failed to load product. Please try again."
        });
      });

    return () => controller.abort();
  }, [id]);

  // A result for a different id is stale, so treat it as still loading.
  const isCurrent = result.id === id;

  return {
    loading: !isCurrent,
    error: isCurrent ? result.error : null,
    product: isCurrent ? result.product : null
  };
}

export default useProductDetail;
