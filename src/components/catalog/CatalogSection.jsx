import FilterSidebar from "./FilterSidebar";
import ProductGrid from "./ProductGrid";
import Pagination from "./Pagination";
import ProductForm from "./ProductForm";
import Container from "../layout/Container";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import useCatalogProducts from "@/hooks/useCatalogProducts";
import useCatalogFilters from "@/hooks/useCatalogFilters";

function CatalogSection() {
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const {
    products,
    categories,
    loading,
    error,
    savingProduct,
    isDeletingProduct,
    mutationError,
    clearMutationError,
    saveProduct: saveProductRequest,
    deleteProduct: deleteProductRequest
  } = useCatalogProducts();
  const {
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
  } = useCatalogFilters(products);

  const closeProductForm = () => {
    setShowProductForm(false);
    setEditingProduct(null);
  };

  const openCreateForm = () => {
    setEditingProduct(null);
    clearMutationError();
    setShowProductForm(true);
  };

  const openEditForm = (product) => {
    setEditingProduct(product);
    clearMutationError();
    setShowProductForm(true);
  };

  const saveProduct = async (values) => {
    const saved = await saveProductRequest(editingProduct, values);
    if (!saved) {
      return;
    }

    resetPage();
    if (editingProduct === null) {
      clearSelectedCategories();
    }
    closeProductForm();
  };

  const deleteProduct = async (product) => {
    if (!window.confirm(`Hapus produk "${product.title}"?`)) {
      return;
    }

    const deleted = await deleteProductRequest(product);
    if (deleted) {
      resetPage();
    }
  };

  return (
    <section>
      <Container className="flex gap-6 py-6 flex-wrap">
        <FilterSidebar
          range={range}
          setRange={updateRange}
          priceBounds={priceBounds}
          categories={categories}
          selectedCategories={selectedCategories}
          toggleCategory={toggleCategory}
        />
        {loading ? (
          <p role="status">Memuat produk...</p>
        ) : error ? (
          <p role="alert">{error}</p>
        ) : (
          <div className="min-w-0 flex-[3_1_30rem] space-y-6">
            <div className="flex justify-end">
              <Button
                type="button"
                onClick={openCreateForm}
                disabled={savingProduct || isDeletingProduct}
              >
                Tambah produk
              </Button>
            </div>
            {mutationError && <p role="alert">{mutationError}</p>}
            {showProductForm && (
              <ProductForm
                key={editingProduct?.id ?? "new-product"}
                product={editingProduct}
                categories={categories}
                saving={savingProduct}
                onSubmit={saveProduct}
                onCancel={closeProductForm}
              />
            )}
            {filteredProducts.length === 0 ? (
              <p role="status">Tidak ada produk yang cocok dengan filter.</p>
            ) : (
              <>
                <ProductGrid
                  paginatedProduct={paginatedProducts}
                  onEdit={openEditForm}
                  onDelete={deleteProduct}
                  disabled={savingProduct || isDeletingProduct}
                />
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}

export default CatalogSection;
