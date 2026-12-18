import { useEffect, useState } from "react";
import { fetchJson } from "@/lib/fetchJson";
import { isProduct } from "@/lib/isProduct";
import { initialProducts } from "@/data/initialProducts";

const productsUrl = "https://fakestoreapi.com/products";
const categoriesUrl = `${productsUrl}/categories`;

const initialCategories = Array.from(
  new Set(
    initialProducts
      .map((product) => product.category)
      .filter((category) => typeof category === "string")
  )
);

function getProductUrls(selectedCategories) {
  if (selectedCategories.length === 0) return [productsUrl];

  return selectedCategories.map(
    (category) => `${productsUrl}/category/${encodeURIComponent(category)}`
  );
}

export default function useCatalogProducts(selectedCategories) {
  const isUnfiltered = selectedCategories.length === 0;
  const [products, setProducts] = useState(() =>
    isUnfiltered ? initialProducts : []
  );
  const [categories, setCategories] = useState(initialCategories);
  const [loading, setLoading] = useState(() => !isUnfiltered);
  const [error, setError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [mutationError, setMutationError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function loadProducts() {
      const hasInitialFallback = isUnfiltered && initialProducts.length > 0;
      if (hasInitialFallback) {
        setProducts((current) =>
          current.length === initialProducts.length ? current : initialProducts
        );
      } else {
        setLoading(true);
      }
      setError(null);

      try {
        const urls = getProductUrls(selectedCategories);

        const results = await Promise.all(
          urls.map((url) => fetchJson(url, {}, "Failed to fetch products."))
        );
        if (ignore) return;

        const productData = results.flat();
        if (productData.length === 0) {
          throw new Error("Product data is unavailable.");
        }
        if (!productData.every(isProduct)) {
          throw new Error("Invalid product data.");
        }
        setProducts((current) =>
          JSON.stringify(current) === JSON.stringify(productData)
            ? current
            : productData
        );
      } catch (error) {
        if (ignore) return;

        console.error("Failed to fetch products:", error);
        if (!hasInitialFallback) {
          setError("Failed to load catalog. Please try again.");
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadProducts();
    return () => {
      ignore = true;
    };
  }, [selectedCategories, isUnfiltered]);

  useEffect(() => {
    let ignore = false;

    async function loadCategories() {
      try {
        const categoryData = await fetchJson(
          categoriesUrl,
          {},
          "Failed to fetch product categories."
        );
        if (ignore) return;

        if (
          !Array.isArray(categoryData) ||
          !categoryData.every((category) => typeof category === "string")
        ) {
          throw new Error("Invalid category data.");
        }
        setCategories((current) =>
          JSON.stringify(current) === JSON.stringify(categoryData)
            ? current
            : categoryData
        );
      } catch (error) {
        if (ignore) return;

        console.error("Failed to fetch categories:", error);
        if (initialCategories.length === 0) {
          setError("Failed to load catalog. Please try again.");
        }
      }
    }

    loadCategories();
    return () => {
      ignore = true;
    };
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
