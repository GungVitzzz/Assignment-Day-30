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
    let ignore = false;

    fetchJson(
      `https://fakestoreapi.com/products/${id}`,
      undefined,
      "Failed to fetch product data."
    )
      .then((data) => {
        if (ignore) return;
        if (!isProduct(data)) {
          throw new Error("Invalid product data.");
        }

        setResult({ id, product: data, error: null });
      })
      .catch((error) => {
        if (ignore) return;

        console.error("Failed to fetch product data:", error);
        setResult({
          id,
          product: null,
          error: "Failed to load product. Please try again."
        });
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  const isCurrent = result.id === id;

  return {
    loading: !isCurrent,
    error: isCurrent ? result.error : null,
    product: isCurrent ? result.product : null
  };
}

export default useProductDetail;
