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
        throw new Error("Failed to fetch products.");
      }
      return response.json();
    });
    const categoriesRequest = fetch(`${productsUrl}/categories`, {
      signal: controller.signal
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch product categories.");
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
          throw new Error("Invalid category data.");
        }
        setCategories(data);
      });

    Promise.all([productsRequest, categoriesRequest])
      .then(([data]) => {
        if (controller.signal.aborted) {
          return;
        }

        if (!Array.isArray(data) || data.length === 0) {
          throw new Error("Product data is unavailable.");
        }

        if (!data.every(isProduct)) {
          throw new Error("Invalid product data.");
        }

        setProducts(data);
      })
      .catch((error) => {
        if (controller.signal.aborted) {
          return;
        }

        console.error("Failed to fetch data:", error);
        setError("Failed to load catalog. Please try again.");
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
        throw new Error("Failed to save product.");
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
        throw new Error("Invalid product response data.");
      }

      const nextProducts = isEditing
        ? products.map((item) => (item.id === product.id ? savedProduct : item))
        : [savedProduct, ...products];
      setProducts(nextProducts);
      return true;
    } catch (error) {
      console.error("Failed to save product:", error);
      setMutationError("Failed to save product. Please try again.");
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
        throw new Error("Failed to delete product.");
      }

      const nextProducts = products.filter((item) => item.id !== product.id);
      setProducts(nextProducts);
      return true;
    } catch (error) {
      console.error("Failed to delete product:", error);
      setMutationError("Failed to delete product. Please try again.");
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
