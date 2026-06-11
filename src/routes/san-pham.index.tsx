import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/san-pham/")({
  head: () => ({
    meta: [
      { title: "Sản phẩm inox 304 – Nắp hố ga, cửa thăm | Inox An Hưng" },
      { name: "description", content: "Danh mục sản phẩm inox 304 của Inox An Hưng: nắp hố ga inox, cửa thăm hộp kỹ thuật, cửa thăm trần. Gia công theo yêu cầu." },
      { property: "og:title", content: "Sản phẩm inox 304 | Inox An Hưng" },
      { property: "og:description", content: "Nắp hố ga, cửa thăm kỹ thuật, cửa thăm trần inox 304 – gia công theo yêu cầu." },
      { property: "og:url", content: "/san-pham" },
    ],
    links: [{ rel: "canonical", href: "/san-pham" }],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <div className="container-page section">
      <div className="max-w-2xl mb-10">
        <div className="text-sm font-bold text-accent uppercase tracking-widest mb-3">Sản phẩm</div>
        <h1 className="text-4xl md:text-5xl font-black text-primary mb-4">Sản phẩm inox 304</h1>
        <p className="text-muted-foreground">
          Toàn bộ sản phẩm Inox An Hưng được sản xuất từ inox 304 nguyên tấm, gia công chính xác tại xưởng KCN Tây Bắc Ga – Thanh Hóa.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </div>
  );
}
