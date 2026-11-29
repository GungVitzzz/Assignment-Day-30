import { useEffect, useState } from "react";
import { isProduct } from "@/lib/isProduct";

function useProductDetail(id) {
  const [productResult, setProductResult] = useState({
    id: null,
    product: null,
    error: null
  });

  useEffect(() => {
    const controller = new AbortController();

    fetch(`https://fakestoreapi.com/products/${id}`, {
      signal: controller.signal
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch product data.");
        }
        return response.json();
      })
      .then((data) => {
        if (!isProduct(data)) {
          throw new Error("Invalid product data.");
        }

        if (controller.signal.aborted) {
          return;
        }

        console.log("Product details:", data);
        setProductResult({ id, product: data, error: null });
      })
      .catch((error) => {
        if (controller.signal.aborted) {
          return;
        }

        console.error("Failed to fetch product data:", error);
        setProductResult({
          id,
          product: null,
          error: "Failed to load product. Please try again."
        });
      });

    return () => controller.abort();
  }, [id]);

  const loading = productResult.id !== id;
  const error = loading ? null : productResult.error;
  const product = loading || error ? null : productResult.product;

  return { loading, error, product };
}

export default useProductDetail;
