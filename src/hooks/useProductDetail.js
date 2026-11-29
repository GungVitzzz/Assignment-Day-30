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
          throw new Error("Gagal mengambil data produk.");
        }
        return response.json();
      })
      .then((data) => {
        if (!isProduct(data)) {
          throw new Error("Data produk tidak valid.");
        }

        if (controller.signal.aborted) {
          return;
        }

        console.log("Detail produk:", data);
        setProductResult({ id, product: data, error: null });
      })
      .catch((error) => {
        if (controller.signal.aborted) {
          return;
        }

        console.error("Gagal ambil data produk:", error);
        setProductResult({
          id,
          product: null,
          error: "Gagal memuat produk. Silakan coba lagi."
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
