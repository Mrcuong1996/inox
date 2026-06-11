import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, MessageCircle, FileText, ShoppingCart, Check } from "lucide-react";
import { getProduct, products, type Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { COMPANY } from "@/lib/company";

export const Route = createFileRoute("/san-pham/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    if (!p) return { meta: [{ title: "Sản phẩm | Inox An Hưng" }] };
    return {
      meta: [
        { title: p.seoTitle },
        { name: "description", content: p.seoDescription },
        { property: "og:title", content: p.seoTitle },
        { property: "og:description", content: p.seoDescription },
        { property: "og:type", content: "product" },
        { property: "og:image", content: p.image },
        { property: "og:url", content: `/san-pham/${p.slug}` },
      ],
      links: [{ rel: "canonical", href: `/san-pham/${p.slug}` }],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.name,
          image: p.image,
          description: p.seoDescription,
          brand: { "@type": "Brand", name: "Inox An Hưng" },
          category: p.category,
        }),
      }],
    };
  },
  notFoundComponent: () => (
    <div className="container-page section text-center">
      <h1 className="text-3xl font-black text-primary mb-4">Không tìm thấy sản phẩm</h1>
      <Link to="/san-pham" className="btn-primary">Xem tất cả sản phẩm</Link>
    </div>
  ),
  errorComponent: ({ error, reset }) => (
    <div className="container-page section text-center">
      <h1 className="text-2xl font-bold mb-2">Đã xảy ra lỗi</h1>
      <p className="text-muted-foreground mb-4">{error.message}</p>
      <button onClick={reset} className="btn-primary">Thử lại</button>
    </div>
  ),
  component: ProductDetail,
});

function ProductDetail() {
  const { product: p } = Route.useLoaderData() as { product: Product };
  const [size, setSize] = useState(p.sizes[0]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const handleAdd = () => {
    addItem({ slug: p.slug, name: p.name, size, quantity: qty });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="container-page section">
      <nav className="text-sm text-muted-foreground mb-6">
        <Link to="/" className="hover:text-primary">Trang chủ</Link> /{" "}
        <Link to="/san-pham" className="hover:text-primary">Sản phẩm</Link> /{" "}
        <span className="text-foreground">{p.shortName}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-10 mb-16">
        <div>
          <img src={p.image} alt={p.name} className="w-full rounded-xl shadow-lg border border-border" />
          <div className="grid grid-cols-4 gap-2 mt-3">
            {[p.image, p.image, p.image, p.image].map((src, i) => (
              <img key={i} src={src} alt="" className="rounded border border-border opacity-80" />
            ))}
          </div>
        </div>

        <div>
          <div className="text-xs font-bold text-accent uppercase tracking-widest mb-2">{p.category}</div>
          <h1 className="text-3xl md:text-4xl font-black text-primary mb-4">{p.name}</h1>
          <p className="text-muted-foreground mb-6">{p.description}</p>

          <div className="bg-secondary/50 rounded-lg p-5 mb-6 space-y-3">
            <div className="flex"><span className="font-semibold w-32 shrink-0">Chất liệu:</span><span>{p.material}</span></div>
            <div className="flex"><span className="font-semibold w-32 shrink-0">Xuất xứ:</span><span>Inox An Hưng – Thanh Hóa</span></div>
            {p.loadCapacity && (
              <div className="flex"><span className="font-semibold w-32 shrink-0">Tải trọng:</span><span>{p.loadCapacity.join(" / ")}</span></div>
            )}
          </div>

          <div className="mb-5">
            <label className="font-semibold block mb-2">Chọn kích thước:</label>
            <div className="flex flex-wrap gap-2">
              {p.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`px-3 py-2 rounded border-2 text-sm font-medium transition ${
                    size === s ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6 flex items-center gap-3">
            <label className="font-semibold">Số lượng:</label>
            <div className="flex items-center border-2 border-border rounded">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2 hover:bg-secondary">−</button>
              <input
                type="number"
                value={qty}
                onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-16 text-center border-x border-border py-2 outline-none"
              />
              <button onClick={() => setQty(qty + 1)} className="px-3 py-2 hover:bg-secondary">+</button>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mb-6">
            <button onClick={handleAdd} className="btn-primary">
              <ShoppingCart className="w-5 h-5" /> {added ? "Đã thêm!" : "Thêm vào giỏ"}
            </button>
            <Link to="/bao-gia" className="btn-outline"><FileText className="w-5 h-5" /> Yêu cầu báo giá</Link>
          </div>

          <div className="flex flex-wrap gap-3">
            <a href={`tel:${COMPANY.phoneIntl}`} className="btn-call !py-2 text-sm"><Phone className="w-4 h-4" /> Gọi {COMPANY.phone}</a>
            <a href={COMPANY.zaloUrl} target="_blank" rel="noopener" className="btn-zalo !py-2 text-sm"><MessageCircle className="w-4 h-4" /> Chat Zalo</a>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-10 mb-16">
        <div>
          <h2 className="text-2xl font-black text-primary mb-4">Ưu điểm nổi bật</h2>
          <ul className="space-y-2">
            {p.features.map((f) => (
              <li key={f} className="flex gap-2"><Check className="w-5 h-5 text-accent shrink-0 mt-0.5" /><span>{f}</span></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-black text-primary mb-4">Kích thước có sẵn</h2>
          <div className="grid grid-cols-2 gap-2">
            {p.sizes.map((s) => (
              <div key={s} className="bg-secondary/60 px-4 py-2 rounded font-medium text-center">{s}</div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-3">* Nhận gia công các kích thước khác theo yêu cầu khách hàng.</p>
        </div>
      </div>

      <section>
        <h2 className="text-2xl font-black text-primary mb-6">Sản phẩm khác</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {products.filter((x) => x.slug !== p.slug).map((other) => (
            <Link key={other.slug} to="/san-pham/$slug" params={{ slug: other.slug }} className="group block rounded-lg border border-border overflow-hidden hover:shadow-lg transition">
              <img src={other.image} alt={other.name} loading="lazy" className="aspect-[4/3] w-full object-cover group-hover:scale-105 transition" />
              <div className="p-4">
                <div className="font-bold text-primary">{other.name}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
