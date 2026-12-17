import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/formatPrice";

export default function ProductCard({
  item,
  onEdit,
  onDelete,
  disabled,
  canManage,
  priority = false
}) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      <Link to={`/products/${item.id}`} className="flex flex-1 flex-col">
        <img
          src={`/images/products/${item.id}.webp`}
          alt={item.title}
          width={400}
          height={400}
          className="aspect-square w-full bg-card object-contain p-4"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          onError={(e) => {
            e.currentTarget.onerror = null;
            if (item.image) {
              e.currentTarget.src = item.image;
            }
          }}
        />

        <div className="flex flex-col gap-4 p-4">
          <h3 className="font-medium">{item.title}</h3>
          <p className="text-sm text-muted-foreground">{item.category}</p>
          <p className="line-clamp-3 text-sm text-muted-foreground">
            {item.description}
          </p>
          <p className="font-semibold">{formatPrice(item.price)}</p>
        </div>
      </Link>
      {canManage && (
        <div className="flex gap-2 px-4 pb-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => onEdit(item)}
            disabled={disabled}
          >
            Edit
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={() => onDelete(item)}
            disabled={disabled}
          >
            Delete
          </Button>
        </div>
      )}
    </article>
  );
}
