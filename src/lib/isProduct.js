export function isProduct(product) {
  return (
    typeof product?.id === "number" &&
    typeof product.title === "string" &&
    typeof product.category === "string" &&
    typeof product.description === "string" &&
    typeof product.image === "string" &&
    Number.isFinite(product.price) &&
    Number.isFinite(product.rating?.rate) &&
    Number.isFinite(product.rating?.count)
  );
}
