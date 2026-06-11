import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ShoppingCart, FileText, Phone, MessageCircle, Check } from "lucide-react";
import { R as Route, u as useCart, C as COMPANY, a as products } from "./router-BE6LGcZK.js";
import "@tanstack/react-query";
function ProductDetail() {
  const {
    product: p
  } = Route.useLoaderData();
  const [size, setSize] = useState(p.sizes[0]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const {
    addItem
  } = useCart();
  const handleAdd = () => {
    addItem({
      slug: p.slug,
      name: p.name,
      size,
      quantity: qty
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2e3);
  };
  return /* @__PURE__ */ jsxs("div", { className: "container-page section", children: [
    /* @__PURE__ */ jsxs("nav", { className: "text-sm text-muted-foreground mb-6", children: [
      /* @__PURE__ */ jsx(Link, { to: "/", className: "hover:text-primary", children: "Trang chủ" }),
      " /",
      " ",
      /* @__PURE__ */ jsx(Link, { to: "/san-pham", className: "hover:text-primary", children: "Sản phẩm" }),
      " /",
      " ",
      /* @__PURE__ */ jsx("span", { className: "text-foreground", children: p.shortName })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid lg:grid-cols-2 gap-10 mb-16", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("img", { src: p.image, alt: p.name, className: "w-full rounded-xl shadow-lg border border-border" }),
        /* @__PURE__ */ jsx("div", { className: "grid grid-cols-4 gap-2 mt-3", children: [p.image, p.image, p.image, p.image].map((src, i) => /* @__PURE__ */ jsx("img", { src, alt: "", className: "rounded border border-border opacity-80" }, i)) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "text-xs font-bold text-accent uppercase tracking-widest mb-2", children: p.category }),
        /* @__PURE__ */ jsx("h1", { className: "text-3xl md:text-4xl font-black text-primary mb-4", children: p.name }),
        /* @__PURE__ */ jsx("p", { className: "text-muted-foreground mb-6", children: p.description }),
        /* @__PURE__ */ jsxs("div", { className: "bg-secondary/50 rounded-lg p-5 mb-6 space-y-3", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex", children: [
            /* @__PURE__ */ jsx("span", { className: "font-semibold w-32 shrink-0", children: "Chất liệu:" }),
            /* @__PURE__ */ jsx("span", { children: p.material })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex", children: [
            /* @__PURE__ */ jsx("span", { className: "font-semibold w-32 shrink-0", children: "Xuất xứ:" }),
            /* @__PURE__ */ jsx("span", { children: "Inox An Hưng – Thanh Hóa" })
          ] }),
          p.loadCapacity && /* @__PURE__ */ jsxs("div", { className: "flex", children: [
            /* @__PURE__ */ jsx("span", { className: "font-semibold w-32 shrink-0", children: "Tải trọng:" }),
            /* @__PURE__ */ jsx("span", { children: p.loadCapacity.join(" / ") })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mb-5", children: [
          /* @__PURE__ */ jsx("label", { className: "font-semibold block mb-2", children: "Chọn kích thước:" }),
          /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2", children: p.sizes.map((s) => /* @__PURE__ */ jsx("button", { onClick: () => setSize(s), className: `px-3 py-2 rounded border-2 text-sm font-medium transition ${size === s ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`, children: s }, s)) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mb-6 flex items-center gap-3", children: [
          /* @__PURE__ */ jsx("label", { className: "font-semibold", children: "Số lượng:" }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center border-2 border-border rounded", children: [
            /* @__PURE__ */ jsx("button", { onClick: () => setQty(Math.max(1, qty - 1)), className: "px-3 py-2 hover:bg-secondary", children: "−" }),
            /* @__PURE__ */ jsx("input", { type: "number", value: qty, onChange: (e) => setQty(Math.max(1, parseInt(e.target.value) || 1)), className: "w-16 text-center border-x border-border py-2 outline-none" }),
            /* @__PURE__ */ jsx("button", { onClick: () => setQty(qty + 1), className: "px-3 py-2 hover:bg-secondary", children: "+" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-3 mb-6", children: [
          /* @__PURE__ */ jsxs("button", { onClick: handleAdd, className: "btn-primary", children: [
            /* @__PURE__ */ jsx(ShoppingCart, { className: "w-5 h-5" }),
            " ",
            added ? "Đã thêm!" : "Thêm vào giỏ"
          ] }),
          /* @__PURE__ */ jsxs(Link, { to: "/bao-gia", className: "btn-outline", children: [
            /* @__PURE__ */ jsx(FileText, { className: "w-5 h-5" }),
            " Yêu cầu báo giá"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-3", children: [
          /* @__PURE__ */ jsxs("a", { href: `tel:${COMPANY.phoneIntl}`, className: "btn-call !py-2 text-sm", children: [
            /* @__PURE__ */ jsx(Phone, { className: "w-4 h-4" }),
            " Gọi ",
            COMPANY.phone
          ] }),
          /* @__PURE__ */ jsxs("a", { href: COMPANY.zaloUrl, target: "_blank", rel: "noopener", className: "btn-zalo !py-2 text-sm", children: [
            /* @__PURE__ */ jsx(MessageCircle, { className: "w-4 h-4" }),
            " Chat Zalo"
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-2 gap-10 mb-16", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { className: "text-2xl font-black text-primary mb-4", children: "Ưu điểm nổi bật" }),
        /* @__PURE__ */ jsx("ul", { className: "space-y-2", children: p.features.map((f) => /* @__PURE__ */ jsxs("li", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsx(Check, { className: "w-5 h-5 text-accent shrink-0 mt-0.5" }),
          /* @__PURE__ */ jsx("span", { children: f })
        ] }, f)) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { className: "text-2xl font-black text-primary mb-4", children: "Kích thước có sẵn" }),
        /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 gap-2", children: p.sizes.map((s) => /* @__PURE__ */ jsx("div", { className: "bg-secondary/60 px-4 py-2 rounded font-medium text-center", children: s }, s)) }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-3", children: "* Nhận gia công các kích thước khác theo yêu cầu khách hàng." })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { children: [
      /* @__PURE__ */ jsx("h2", { className: "text-2xl font-black text-primary mb-6", children: "Sản phẩm khác" }),
      /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-3 gap-6", children: products.filter((x) => x.slug !== p.slug).map((other) => /* @__PURE__ */ jsxs(Link, { to: "/san-pham/$slug", params: {
        slug: other.slug
      }, className: "group block rounded-lg border border-border overflow-hidden hover:shadow-lg transition", children: [
        /* @__PURE__ */ jsx("img", { src: other.image, alt: other.name, loading: "lazy", className: "aspect-[4/3] w-full object-cover group-hover:scale-105 transition" }),
        /* @__PURE__ */ jsx("div", { className: "p-4", children: /* @__PURE__ */ jsx("div", { className: "font-bold text-primary", children: other.name }) })
      ] }, other.slug)) })
    ] })
  ] });
}
export {
  ProductDetail as component
};
