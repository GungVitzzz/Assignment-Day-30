import { Link, useParams } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import Container from "@/components/layout/Container";
import useProductDetail from "@/hooks/useProductDetail";

function ProductDetailPage() {
  const { id } = useParams();
  const { loading, error, product } = useProductDetail(id);

  if (loading) {
    return (
      <Container className="py-8">
        <p role="status">Memuat produk...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-8">
        <p role="alert">{error}</p>
      </Container>
    );
  }

  return (
    <Container className="flex flex-col gap-6 py-8">
      <Link to="/" className={buttonVariants()}>
        Kembali ke katalog
      </Link>
      <div className="grid gap-8 md:grid-cols-2 md:items-start">
        <div className="flex aspect-square items-center justify-center rounded-xl border border-border bg-card p-6">
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-contain"
          />
        </div>
        <div className="flex flex-col items-start gap-4">
          <Badge variant="secondary">{product.category}</Badge>
          <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
            {product.title}
          </h1>
          <p className="text-sm text-muted-foreground">
            Rating: {product.rating.rate} / 5 ({product.rating.count} reviews)
          </p>
          <p className="text-2xl font-semibold">
            {new Intl.NumberFormat("en-US", {
              style: "currency",
              currency: "USD"
            }).format(product.price)}
          </p>
          <p className="leading-relaxed text-muted-foreground">
            {product.description}
          </p>
        </div>
      </div>
    </Container>
  );
}

export default ProductDetailPage;
