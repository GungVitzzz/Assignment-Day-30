import { useEffect, useState } from "react";
import { isProduct } from "@/lib/isProduct";

const productsUrl = "https://fakestoreapi.com/products";

function useCatalogProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [savingProduct, setSavingProduct] = useState(false);
  const [isDeletingProduct, setIsDeletingProduct] = useState(false);
  const [mutationError, setMutationError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const productsRequest = fetch(productsUrl, {
      signal: controller.signal
    }).then((response) => {
      if (!response.ok) {
        throw new Error("Gagal mengambil data produk.");
      }
      return response.json();
    });
    const categoriesRequest = fetch(
      `${productsUrl}/categories`,
      { signal: controller.signal }
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Gagal mengambil kategori produk.");
        }
        return response.json();
      })
      .then((data) => {
        if (controller.signal.aborted) {
          return;
        }

        if (
          !Array.isArray(data) ||
          !data.every((category) => typeof category === "string")
        ) {
          throw new Error("Data kategori tidak valid.");
        }
        setCategories(data);
      });

    Promise.all([productsRequest, categoriesRequest])
      .then(([data]) => {
        if (controller.signal.aborted) {
          return;
        }

        if (!Array.isArray(data) || data.length === 0) {
          throw new Error("Data produk tidak tersedia.");
        }

        if (!data.every(isProduct)) {
          throw new Error("Data produk tidak valid.");
        }

        setProducts(data);
      })
      .catch((error) => {
        if (controller.signal.aborted) {
          return;
        }

        console.error("Gagal ambil data:", error);
        setError("Gagal memuat katalog. Silakan coba lagi.");
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  const saveProduct = async (product, values) => {
    setSavingProduct(true);
    setMutationError(null);

    try {
      const isEditing = product !== null;
      const response = await fetch(
        isEditing ? `${productsUrl}/${product.id}` : productsUrl,
        {
          method: isEditing ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values)
        }
      );

      if (!response.ok) {
        throw new Error("Gagal menyimpan produk.");
      }

      const savedData = await response.json();
      const savedProduct = {
        ...(isEditing ? product : {}),
        ...values,
        ...savedData,
        id: isEditing ? product.id : savedData?.id,
        rating: savedData?.rating ?? values.rating
      };
      if (!isProduct(savedProduct)) {
        throw new Error("Respons produk tidak valid.");
      }

      const nextProducts = isEditing
        ? products.map((item) =>
            item.id === product.id ? savedProduct : item
          )
        : [savedProduct, ...products];
      setProducts(nextProducts);
      return true;
    } catch (error) {
      console.error("Gagal menyimpan produk:", error);
      setMutationError("Gagal menyimpan produk. Silakan coba lagi.");
      return false;
    } finally {
      setSavingProduct(false);
    }
  };

  const deleteProduct = async (product) => {
    setIsDeletingProduct(true);
    setMutationError(null);

    try {
      const response = await fetch(`${productsUrl}/${product.id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Gagal menghapus produk.");
      }

      const nextProducts = products.filter((item) => item.id !== product.id);
      setProducts(nextProducts);
      return true;
    } catch (error) {
      console.error("Gagal menghapus produk:", error);
      setMutationError("Gagal menghapus produk. Silakan coba lagi.");
      return false;
    } finally {
      setIsDeletingProduct(false);
    }
  };

  const clearMutationError = () => setMutationError(null);

  return {
    products,
    categories,
    loading,
    error,
    savingProduct,
    isDeletingProduct,
    mutationError,
    clearMutationError,
    saveProduct,
    deleteProduct
  };
}

export default useCatalogProducts;
