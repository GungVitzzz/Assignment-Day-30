import { useEffect, useState } from "react";
import { fetchJson } from "@/lib/fetchJson";
import { isProduct } from "@/lib/isProduct";

const productsUrl = "https://fakestoreapi.com/products";
const categoriesUrl = `${productsUrl}/categories`;

function useCatalogProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [mutationError, setMutationError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function load() {
      try {
        const [productData, categoryData] = await Promise.all([
          fetchJson(productsUrl, { signal }, "Failed to fetch products."),
          fetchJson(
            categoriesUrl,
            { signal },
            "Failed to fetch product categories."
          )
        ]);
        if (signal.aborted) return;

        if (
          !Array.isArray(categoryData) ||
          !categoryData.every((category) => typeof category === "string")
        ) {
          throw new Error("Invalid category data.");
        }
        setCategories(categoryData);

        if (!Array.isArray(productData) || productData.length === 0) {
          throw new Error("Product data is unavailable.");
        }
        if (!productData.every(isProduct)) {
          throw new Error("Invalid product data.");
        }
        setProducts(productData);
      } catch (error) {
        if (signal.aborted) return;

        console.error("Failed to fetch data:", error);
        setError("Failed to load catalog. Please try again.");
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, []);

  const saveProduct = async (product, values) => {
    setIsSaving(true);
    setMutationError(null);

    try {
      const isEditing = product !== null;
      const savedData = await fetchJson(
        isEditing ? `${productsUrl}/${product.id}` : productsUrl,
        {
          method: isEditing ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values)
        },
        "Failed to save product."
      );

      const savedProduct = {
        ...(isEditing ? product : {}),
        ...values,
        ...savedData,
        id: isEditing ? product.id : savedData?.id,
        rating: savedData?.rating ?? values.rating
      };
      if (!isProduct(savedProduct)) {
        throw new Error("Invalid product response data.");
      }

      setProducts((current) =>
        isEditing
          ? current.map((item) =>
              item.id === product.id ? savedProduct : item
            )
          : [savedProduct, ...current]
      );
      return true;
    } catch (error) {
      console.error("Failed to save product:", error);
      setMutationError("Failed to save product. Please try again.");
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const deleteProduct = async (product) => {
    setIsDeleting(true);
    setMutationError(null);

    try {
      const response = await fetch(`${productsUrl}/${product.id}`, {
        method: "DELETE"
      });
      if (!response.ok) {
        throw new Error("Failed to delete product.");
      }

      setProducts((current) =>
        current.filter((item) => item.id !== product.id)
      );
      return true;
    } catch (error) {
      console.error("Failed to delete product:", error);
      setMutationError("Failed to delete product. Please try again.");
      return false;
    } finally {
      setIsDeleting(false);
    }
  };

  const clearMutationError = () => setMutationError(null);

  return {
    products,
    categories,
    loading,
    error,
    isSaving,
    isDeleting,
    mutationError,
    clearMutationError,
    saveProduct,
    deleteProduct
  };
}

export default useCatalogProducts;
