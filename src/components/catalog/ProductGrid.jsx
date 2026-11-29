import ProductCard from "./ProductCard";

function ProductGrid({ paginatedProduct, onEdit, onDelete, disabled }) {
  return (
    <div className="grid min-w-0 flex-[3_1_30rem] gap-6 grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))]">
      {paginatedProduct.map((item) => (
        <ProductCard
          key={item.id}
          item={item}
          onEdit={onEdit}
          onDelete={onDelete}
          disabled={disabled}
        />
      ))}
    </div>
  );
}

export default ProductGrid;
