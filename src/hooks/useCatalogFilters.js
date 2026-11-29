import { useState } from "react";
import { priceRange } from "@/data/filters";

const itemsPerPage = 6;

function getPriceBounds(products) {
  if (products.length === 0) {
    return [priceRange.min, priceRange.max];
  }

  const prices = products.map((product) => product.price);
  return [Math.min(...prices), Math.max(...prices)];
}

function useCatalogFilters(products) {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategories, setSelectedCategories] = useState([]);
  // The chosen range belongs to the products array it was set on, so it
  // falls back to the full bounds whenever the product list changes.
  const [rangeFilter, setRangeFilter] = useState(null);

  const priceBounds = getPriceBounds(products);
  const range =
    rangeFilter?.products === products ? rangeFilter.range : priceBounds;

  const toggleCategory = (category) => {
    setCurrentPage(1);
    setSelectedCategories((categories) =>
      categories.includes(category)
        ? categories.filter((item) => item !== category)
        : [...categories, category]
    );
  };

  const updateRange = (nextRange) => {
    setRangeFilter({ products, range: nextRange });
    setCurrentPage(1);
  };

  const resetPage = () => setCurrentPage(1);
  const clearSelectedCategories = () => setSelectedCategories([]);

  const filteredProducts = products.filter(
    (item) =>
      item.price >= range[0] &&
      item.price <= range[1] &&
      (selectedCategories.length === 0 ||
        selectedCategories.includes(item.category))
  );
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return {
    currentPage,
    setCurrentPage,
    selectedCategories,
    range,
    priceBounds,
    toggleCategory,
    updateRange,
    filteredProducts,
    totalPages,
    paginatedProducts,
    resetPage,
    clearSelectedCategories
  };
}

export default useCatalogFilters;
