import { jsxs, jsx } from "react/jsx-runtime";
const SplitErrorComponent = ({
  error,
  reset
}) => /* @__PURE__ */ jsxs("div", { className: "container-page section text-center", children: [
  /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold mb-2", children: "Đã xảy ra lỗi" }),
  /* @__PURE__ */ jsx("p", { className: "text-muted-foreground mb-4", children: error.message }),
  /* @__PURE__ */ jsx("button", { onClick: reset, className: "btn-primary", children: "Thử lại" })
] });
export {
  SplitErrorComponent as errorComponent
};
