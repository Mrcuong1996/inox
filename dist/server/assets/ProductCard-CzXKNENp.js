import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
function ProductCard({ product }) {
  return /* @__PURE__ */ jsxs(
    Link,
    {
      to: "/san-pham/$slug",
      params: { slug: product.slug },
      className: "group bg-card border border-border rounded-lg overflow-hidden hover:shadow-[var(--shadow-elevated)] hover:-translate-y-1 transition-all duration-300",
      children: [
        /* @__PURE__ */ jsx("div", { className: "aspect-[4/3] overflow-hidden bg-secondary", children: /* @__PURE__ */ jsx(
          "img",
          {
            src: product.image,
            alt: product.name,
            loading: "lazy",
            className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          }
        ) }),
        /* @__PURE__ */ jsxs("div", { className: "p-5", children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs font-semibold text-accent uppercase tracking-wider mb-2", children: product.category }),
          /* @__PURE__ */ jsx("h3", { className: "text-lg font-bold text-primary mb-2 group-hover:text-accent transition", children: product.name }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground line-clamp-2 mb-4", children: product.description }),
          /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-1.5 mb-4", children: [
            product.sizes.slice(0, 4).map((s) => /* @__PURE__ */ jsx("span", { className: "text-xs px-2 py-1 bg-secondary rounded", children: s }, s)),
            product.sizes.length > 4 && /* @__PURE__ */ jsxs("span", { className: "text-xs px-2 py-1 bg-secondary rounded", children: [
              "+",
              product.sizes.length - 4
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center text-primary font-semibold text-sm", children: [
            "Xem chi tiết ",
            /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4 ml-1 group-hover:translate-x-1 transition" })
          ] })
        ] })
      ]
    }
  );
}
export {
  ProductCard as P
};
