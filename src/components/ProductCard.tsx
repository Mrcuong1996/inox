import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to="/san-pham/$slug"
      params={{ slug: product.slug }}
      className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-[var(--shadow-elevated)] hover:-translate-y-1 transition-all duration-300"
    >
      <div className="aspect-[4/3] overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <div className="text-xs font-semibold text-accent uppercase tracking-wider mb-2">
          {product.category}
        </div>
        <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {product.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {product.sizes.slice(0, 4).map((s) => (
            <span key={s} className="text-xs px-2 py-1 bg-secondary rounded">{s}</span>
          ))}
          {product.sizes.length > 4 && (
            <span className="text-xs px-2 py-1 bg-secondary rounded">+{product.sizes.length - 4}</span>
          )}
        </div>
        <div className="flex items-center text-primary font-semibold text-sm">
          Xem chi tiết <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition" />
        </div>
      </div>
    </Link>
  );
}
