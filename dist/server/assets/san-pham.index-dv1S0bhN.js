import { jsxs, jsx } from "react/jsx-runtime";
import { a as products } from "./router-BE6LGcZK.js";
import { P as ProductCard } from "./ProductCard-CzXKNENp.js";
import "@tanstack/react-query";
import "@tanstack/react-router";
import "react";
import "lucide-react";
function ProductsPage() {
  return /* @__PURE__ */ jsxs("div", { className: "container-page section", children: [
    /* @__PURE__ */ jsxs("div", { className: "max-w-2xl mb-10", children: [
      /* @__PURE__ */ jsx("div", { className: "text-sm font-bold text-accent uppercase tracking-widest mb-3", children: "Sản phẩm" }),
      /* @__PURE__ */ jsx("h1", { className: "text-4xl md:text-5xl font-black text-primary mb-4", children: "Sản phẩm inox 304" }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: "Toàn bộ sản phẩm Inox An Hưng được sản xuất từ inox 304 nguyên tấm, gia công chính xác tại xưởng KCN Tây Bắc Ga – Thanh Hóa." })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6", children: products.map((p) => /* @__PURE__ */ jsx(ProductCard, { product: p }, p.slug)) })
  ] });
}
export {
  ProductsPage as component
};
