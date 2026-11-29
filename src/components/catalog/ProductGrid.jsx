import ProductCard from "./ProductCard";

function ProductGrid({ products, onEdit, onDelete, disabled }) {
  return (
    <div className="grid gap-6 grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))]">
      {products.map((item) => (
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
