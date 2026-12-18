import { lazy, Suspense, useState } from "react";
import FilterSidebar from "./FilterSidebar";
import ProductGrid from "./ProductGrid";
import Pagination from "./Pagination";
const ProductForm = lazy(() => import("./ProductForm"));
import Container from "../layout/Container";
import { Button } from "@/components/ui/button";
import useCatalogProducts from "@/hooks/useCatalogProducts";
import useCatalogFilters from "@/hooks/useCatalogFilters";
import { useAuth } from "@/context/useAuth";

function CatalogSection() {
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [selectedCategories, setSelectedCategories] = useState([]);

  const { isAdmin } = useAuth();

  const {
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
  } = useCatalogProducts(selectedCategories);
  const {
    currentPage,
    setCurrentPage,
    range,
    priceBounds,
    updateRange,
    filteredProducts,
    totalPages,
    paginatedProducts,
    resetPage
  } = useCatalogFilters(products);

  const busy = isSaving || isDeleting;

  const handleCategoryChange = (category) => {
    toggleCategory(category);
    resetPage();
  };

  const toggleCategory = (category) => {
    setCurrentPage(1);
    setSelectedCategories((categories) =>
      categories.includes(category)
        ? categories.filter((item) => item !== category)
        : [...categories, category]
    );
  };

  const closeProductForm = () => {
    setShowProductForm(false);
    setEditingProduct(null);
  };

  const openProductForm = (product = null) => {
    if (!isAdmin) return;
    setEditingProduct(product);
    clearMutationError();
    setShowProductForm(true);
  };

  const handleSave = async (values) => {
    if (!isAdmin) return;
    const saved = await saveProduct(editingProduct, values);
    if (!saved) return;

    resetPage();
    closeProductForm();
  };

  const handleDelete = async (product) => {
    if (!isAdmin) return;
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
        {isAdmin && (
          <div className="flex justify-end">
            <Button
              type="button"
              onClick={() => openProductForm()}
              disabled={busy}
            >
              Add product
            </Button>
          </div>
        )}
        {mutationError && <p role="alert">{mutationError}</p>}
        {isAdmin && showProductForm && (
          <Suspense fallback={<p role="status">Loading form...</p>}>
            <ProductForm
              key={editingProduct?.id ?? "new-product"}
              product={editingProduct}
              categories={categories}
              saving={isSaving}
              onSubmit={handleSave}
              onCancel={closeProductForm}
            />
          </Suspense>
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
              canManage={isAdmin}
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
          toggleCategory={handleCategoryChange}
        />
        {content}
      </Container>
    </section>
  );
}

export default CatalogSection;
