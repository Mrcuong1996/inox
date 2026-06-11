import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { CheckCircle2, ShoppingBag, Trash2, Loader2, Send } from "lucide-react";
import { u as useCart, C as COMPANY } from "./router-BE6LGcZK.js";
import { s as sendEmail } from "./email-DE-iAtAq.js";
import "@tanstack/react-query";
import "@emailjs/browser";
const schema = z.object({
  name: z.string().trim().min(1).max(100),
  phone: z.string().trim().min(8).max(20).regex(/^[0-9+\s()-]+$/),
  address: z.string().trim().min(1).max(300),
  note: z.string().trim().max(1500).optional()
});
function CartPage() {
  const {
    items,
    updateQty,
    remove,
    clear
  } = useCart();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    note: ""
  });
  const [err, setErr] = useState(null);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    if (items.length === 0) {
      setErr("Giỏ hàng đang trống");
      return;
    }
    const r = schema.safeParse(form);
    if (!r.success) {
      setErr("Vui lòng điền đầy đủ thông tin");
      return;
    }
    setErr(null);
    setSending(true);
    const lines = items.map((i, idx) => `${idx + 1}. ${i.name} – ${i.size} – SL: ${i.quantity}`).join("\n");
    const message = ["NỘI DUNG ĐƠN HÀNG", lines, "", "Ghi chú:", form.note || "(không có)"].join("\n");
    try {
      await sendEmail({
        subject: `[Đơn đặt hàng] ${form.name} – ${items.length} sản phẩm`,
        from_name: form.name,
        from_phone: form.phone,
        from_address: form.address,
        message
      });
      setSuccess(true);
      clear();
      setForm({
        name: "",
        phone: "",
        address: "",
        note: ""
      });
    } catch (e2) {
      setErr(e2 instanceof Error ? e2.message : "Gửi không thành công. Vui lòng gọi hotline.");
    } finally {
      setSending(false);
    }
  };
  if (success) {
    return /* @__PURE__ */ jsxs("div", { className: "container-page section text-center max-w-lg mx-auto", children: [
      /* @__PURE__ */ jsx(CheckCircle2, { className: "w-20 h-20 mx-auto text-green-600 mb-4" }),
      /* @__PURE__ */ jsx("h1", { className: "text-3xl font-black text-primary mb-3", children: "Đã gửi đơn hàng!" }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground mb-6", children: "Inox An Hưng đã nhận được đơn đặt hàng của bạn và sẽ liên hệ xác nhận sớm nhất." }),
      /* @__PURE__ */ jsx(Link, { to: "/san-pham", className: "btn-primary", children: "Tiếp tục xem sản phẩm" })
    ] });
  }
  if (items.length === 0) {
    return /* @__PURE__ */ jsxs("div", { className: "container-page section text-center", children: [
      /* @__PURE__ */ jsx(ShoppingBag, { className: "w-16 h-16 mx-auto text-muted-foreground mb-4" }),
      /* @__PURE__ */ jsx("h1", { className: "text-3xl font-black text-primary mb-3", children: "Giỏ hàng trống" }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground mb-6", children: "Bạn chưa thêm sản phẩm nào vào giỏ." }),
      /* @__PURE__ */ jsx(Link, { to: "/san-pham", className: "btn-primary", children: "Xem sản phẩm" })
    ] });
  }
  return /* @__PURE__ */ jsxs("div", { className: "container-page section", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-4xl font-black text-primary mb-8", children: "Giỏ hàng" }),
    /* @__PURE__ */ jsxs("div", { className: "grid lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2 space-y-3", children: [
        items.map((i) => /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-4 bg-card border border-border rounded-lg p-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex-1 min-w-[200px]", children: [
            /* @__PURE__ */ jsx("div", { className: "font-bold text-primary", children: i.name }),
            /* @__PURE__ */ jsxs("div", { className: "text-sm text-muted-foreground", children: [
              "Kích thước: ",
              i.size
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center border-2 border-border rounded", children: [
            /* @__PURE__ */ jsx("button", { onClick: () => updateQty(i.slug, i.size, i.quantity - 1), className: "px-3 py-1.5 hover:bg-secondary", children: "−" }),
            /* @__PURE__ */ jsx("span", { className: "w-12 text-center font-semibold", children: i.quantity }),
            /* @__PURE__ */ jsx("button", { onClick: () => updateQty(i.slug, i.size, i.quantity + 1), className: "px-3 py-1.5 hover:bg-secondary", children: "+" })
          ] }),
          /* @__PURE__ */ jsx("button", { onClick: () => remove(i.slug, i.size), className: "p-2 text-destructive hover:bg-destructive/10 rounded", "aria-label": "Xóa", children: /* @__PURE__ */ jsx(Trash2, { className: "w-5 h-5" }) })
        ] }, i.slug + i.size)),
        /* @__PURE__ */ jsx("button", { onClick: clear, className: "text-sm text-muted-foreground hover:text-destructive", children: "Xóa toàn bộ giỏ hàng" })
      ] }),
      /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "bg-card border border-border rounded-xl p-6 shadow-[var(--shadow-card)] space-y-4 h-fit", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-xl font-black text-primary", children: "Thông tin đặt hàng" }),
        /* @__PURE__ */ jsx("input", { required: true, placeholder: "Họ và tên *", value: form.name, onChange: (e) => setForm({
          ...form,
          name: e.target.value
        }), className: "input3" }),
        /* @__PURE__ */ jsx("input", { required: true, placeholder: "Số điện thoại *", value: form.phone, onChange: (e) => setForm({
          ...form,
          phone: e.target.value
        }), className: "input3" }),
        /* @__PURE__ */ jsx("input", { required: true, placeholder: "Địa chỉ giao hàng *", value: form.address, onChange: (e) => setForm({
          ...form,
          address: e.target.value
        }), className: "input3" }),
        /* @__PURE__ */ jsx("textarea", { rows: 3, placeholder: "Ghi chú", value: form.note, onChange: (e) => setForm({
          ...form,
          note: e.target.value
        }), className: "input3 resize-none" }),
        err && /* @__PURE__ */ jsx("div", { className: "text-destructive text-sm bg-destructive/10 border border-destructive/30 rounded p-3", children: err }),
        /* @__PURE__ */ jsx("button", { type: "submit", disabled: sending, className: "btn-primary w-full disabled:opacity-60", children: sending ? /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(Loader2, { className: "w-5 h-5 animate-spin" }),
          " Đang gửi..."
        ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(Send, { className: "w-5 h-5" }),
          " Gửi đơn đặt hàng"
        ] }) }),
        /* @__PURE__ */ jsxs("p", { className: "text-xs text-muted-foreground text-center", children: [
          "Đơn hàng được gửi trực tiếp tới ",
          COMPANY.email
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("style", { children: `.input3 { width: 100%; padding: 0.65rem 0.9rem; border: 2px solid var(--border); border-radius: 0.5rem; background: white; outline: none; font-size: 0.95rem; }
.input3:focus { border-color: var(--primary); }` })
  ] });
}
export {
  CartPage as component
};
