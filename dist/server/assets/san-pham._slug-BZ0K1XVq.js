import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
const SplitNotFoundComponent = () => /* @__PURE__ */ jsxs("div", { className: "container-page section text-center", children: [
  /* @__PURE__ */ jsx("h1", { className: "text-3xl font-black text-primary mb-4", children: "Không tìm thấy sản phẩm" }),
  /* @__PURE__ */ jsx(Link, { to: "/san-pham", className: "btn-primary", children: "Xem tất cả sản phẩm" })
] });
export {
  SplitNotFoundComponent as notFoundComponent
};
