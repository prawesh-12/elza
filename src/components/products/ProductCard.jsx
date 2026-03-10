import Badge from "../ui/Badge";
import Button from "../ui/Button";
import StarRating from "../ui/StarRating";
import { formatCurrency } from "../../utils/formatters";

export default function ProductCard({
  product,
  onAddToCart,
  actionLabel = "Shop Now",
  showRating = false,
}) {
  return (
    <article className="overflow-hidden border border-[#E8E8E8] bg-white transition hover:border-black dark:border-[#2A2A2A] dark:bg-[#141414] dark:hover:border-white">
      <img
        src={product.thumbnail || product.images?.[0]}
        alt={product.title}
        className="h-48 w-full object-contain p-3"
      />
      <div className="space-y-3 p-3">
        <div className="flex items-center justify-between gap-3">
          <Badge variant="primary">{product.category}</Badge>
          {product.stock ? <Badge>{product.stock} left</Badge> : null}
        </div>
        <div>
          <h3 className="line-clamp-1 text-xs font-medium uppercase tracking-[0.12em] text-[#0A0A0A] dark:text-white">
            {product.title}
          </h3>
          <p className="mt-1 text-sm font-semibold text-[#0A0A0A] dark:text-white">
            {formatCurrency(product.price)}
          </p>
        </div>
        {showRating ? <StarRating rating={product.rating} /> : null}
        <Button className="w-full py-2 text-xs" onClick={() => onAddToCart(product)}>
          {actionLabel}
        </Button>
      </div>
    </article>
  );
}
