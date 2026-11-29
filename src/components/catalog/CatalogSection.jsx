import { useState } from "react";
import FilterSidebar from "./FilterSidebar";
import ProductGrid from "./ProductGrid";
import Pagination from "./Pagination";
import ProductForm from "./ProductForm";
import Container from "../layout/Container";
import { Button } from "@/components/ui/button";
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
    saveProduct,
    deleteProduct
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

  const busy = savingProduct || isDeletingProduct;

  const closeProductForm = () => {
    setShowProductForm(false);
    setEditingProduct(null);
  };

  const openProductForm = (product = null) => {
    setEditingProduct(product);
    clearMutationError();
    setShowProductForm(true);
  };

  const handleSave = async (values) => {
    const saved = await saveProduct(editingProduct, values);
    if (!saved) return;

    resetPage();
    if (!editingProduct) clearSelectedCategories();
    closeProductForm();
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete product "${product.title}"?`)) return;

    if (await deleteProduct(product)) resetPage();
  };

  let content;
  if (loading) {
    content = <p role="status">Loading products...</p>;
  } else if (error) {
    content = <p role="alert">{error}</p>;
  } else {
    content = (
      <div className="min-w-0 flex-[3_1_30rem] space-y-6">
        <div className="flex justify-end">
          <Button
            type="button"
            onClick={() => openProductForm()}
            disabled={busy}
          >
            Add product
          </Button>
        </div>
        {mutationError && <p role="alert">{mutationError}</p>}
        {showProductForm && (
          <ProductForm
            key={editingProduct?.id ?? "new-product"}
            product={editingProduct}
            categories={categories}
            saving={savingProduct}
            onSubmit={handleSave}
            onCancel={closeProductForm}
          />
        )}
        {filteredProducts.length === 0 ? (
          <p role="status">No products match the filters.</p>
        ) : (
          <>
            <ProductGrid
              products={paginatedProducts}
              onEdit={openProductForm}
              onDelete={handleDelete}
              disabled={busy}
            />
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </div>
    );
  }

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
        {content}
      </Container>
    </section>
  );
}

export default CatalogSection;
