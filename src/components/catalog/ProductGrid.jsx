import ProductCard from "./ProductCard";

export default function ProductGrid({
  products,
  onEdit,
  onDelete,
  disabled,
  canManage
}) {
  return (
    <div className="grid gap-6 grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))]">
      {products.map((item, index) => (
        <ProductCard
          key={item.id}
          item={item}
          priority={index === 0}
          onEdit={onEdit}
          onDelete={onDelete}
          disabled={disabled}
          canManage={canManage}
        />
      ))}
    </div>
  );
}
