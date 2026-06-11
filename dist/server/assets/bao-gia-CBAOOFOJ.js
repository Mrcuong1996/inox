import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { z } from "zod";
import { a as products, C as COMPANY } from "./router-BE6LGcZK.js";
import { Phone, MessageCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { s as sendEmail } from "./email-DE-iAtAq.js";
import "@tanstack/react-query";
import "@tanstack/react-router";
import "@emailjs/browser";
const schema = z.object({
  name: z.string().trim().min(1, "Vui lòng nhập họ tên").max(100),
  phone: z.string().trim().min(8, "Số điện thoại không hợp lệ").max(20).regex(/^[0-9+\s()-]+$/, "Số điện thoại không hợp lệ"),
  email: z.string().trim().email("Email không hợp lệ").max(200).optional().or(z.literal("")),
  address: z.string().trim().max(300).optional(),
  product: z.string().min(1, "Vui lòng chọn sản phẩm"),
  size: z.string().max(100).optional(),
  quantity: z.string().max(50).optional(),
  message: z.string().trim().max(1500).optional()
});
function QuotePage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    product: products[0].name,
    size: "",
    quantity: "",
    message: ""
  });
  const [error, setError] = useState(null);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const selected = products.find((p) => p.name === form.product) ?? products[0];
  const submit = async (e) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Thông tin chưa hợp lệ");
      return;
    }
    setError(null);
    setSending(true);
    const subject = `[Yêu cầu báo giá] ${form.product} – ${form.name}`;
    const message = [`Sản phẩm: ${form.product}`, `Kích thước: ${form.size || "(yêu cầu tư vấn)"}`, `Số lượng: ${form.quantity || "(yêu cầu tư vấn)"}`, ``, `Yêu cầu thêm:`, form.message || "(không có)"].join("\n");
    try {
      await sendEmail({
        subject,
        from_name: form.name,
        from_phone: form.phone,
        from_email: form.email,
        from_address: form.address,
        message
      });
      setSuccess(true);
      setForm({
        name: "",
        phone: "",
        email: "",
        address: "",
        product: products[0].name,
        size: "",
        quantity: "",
        message: ""
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gửi không thành công. Vui lòng gọi hotline.");
    } finally {
      setSending(false);
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "container-page section", children: [
    /* @__PURE__ */ jsxs("div", { className: "max-w-3xl mx-auto", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ jsx("div", { className: "text-sm font-bold text-accent uppercase tracking-widest mb-3", children: "Báo giá" }),
        /* @__PURE__ */ jsx("h1", { className: "text-4xl md:text-5xl font-black text-primary mb-4", children: "Yêu cầu báo giá" }),
        /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: "Điền thông tin bên dưới, Inox An Hưng sẽ phản hồi báo giá trong vòng 30 phút trong giờ làm việc." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid sm:grid-cols-3 gap-3 mb-6", children: [
        /* @__PURE__ */ jsxs("a", { href: `tel:${COMPANY.phoneIntl}`, className: "btn-call", children: [
          /* @__PURE__ */ jsx(Phone, { className: "w-4 h-4" }),
          " Gọi ",
          COMPANY.phone
        ] }),
        /* @__PURE__ */ jsxs("a", { href: COMPANY.zaloUrl, target: "_blank", rel: "noopener", className: "btn-zalo", children: [
          /* @__PURE__ */ jsx(MessageCircle, { className: "w-4 h-4" }),
          " Chat Zalo"
        ] }),
        /* @__PURE__ */ jsx("a", { href: `mailto:${COMPANY.email}`, className: "btn-outline", children: "Email báo giá" })
      ] }),
      /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "bg-card border border-border rounded-xl p-6 md:p-8 shadow-[var(--shadow-card)] space-y-5", children: [
        /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-2 gap-5", children: [
          /* @__PURE__ */ jsx(Field, { label: "Họ và tên *", children: /* @__PURE__ */ jsx("input", { required: true, value: form.name, onChange: (e) => setForm({
            ...form,
            name: e.target.value
          }), className: "input" }) }),
          /* @__PURE__ */ jsx(Field, { label: "Số điện thoại *", children: /* @__PURE__ */ jsx("input", { required: true, value: form.phone, onChange: (e) => setForm({
            ...form,
            phone: e.target.value
          }), className: "input" }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-2 gap-5", children: [
          /* @__PURE__ */ jsx(Field, { label: "Email", children: /* @__PURE__ */ jsx("input", { type: "email", value: form.email, onChange: (e) => setForm({
            ...form,
            email: e.target.value
          }), className: "input" }) }),
          /* @__PURE__ */ jsx(Field, { label: "Địa chỉ", children: /* @__PURE__ */ jsx("input", { value: form.address, onChange: (e) => setForm({
            ...form,
            address: e.target.value
          }), className: "input" }) })
        ] }),
        /* @__PURE__ */ jsx(Field, { label: "Sản phẩm *", children: /* @__PURE__ */ jsx("select", { value: form.product, onChange: (e) => setForm({
          ...form,
          product: e.target.value,
          size: ""
        }), className: "input", children: products.map((p) => /* @__PURE__ */ jsx("option", { value: p.name, children: p.name }, p.slug)) }) }),
        /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-2 gap-5", children: [
          /* @__PURE__ */ jsx(Field, { label: "Kích thước", children: /* @__PURE__ */ jsxs("select", { value: form.size, onChange: (e) => setForm({
            ...form,
            size: e.target.value
          }), className: "input", children: [
            /* @__PURE__ */ jsx("option", { value: "", children: "-- Chọn kích thước --" }),
            selected.sizes.map((s) => /* @__PURE__ */ jsx("option", { value: s, children: s }, s)),
            /* @__PURE__ */ jsx("option", { value: "Khác (ghi rõ trong yêu cầu)", children: "Khác (ghi rõ trong yêu cầu)" })
          ] }) }),
          /* @__PURE__ */ jsx(Field, { label: "Số lượng", children: /* @__PURE__ */ jsx("input", { value: form.quantity, onChange: (e) => setForm({
            ...form,
            quantity: e.target.value
          }), placeholder: "VD: 10 cái", className: "input" }) })
        ] }),
        /* @__PURE__ */ jsx(Field, { label: "Yêu cầu kỹ thuật / Ghi chú", children: /* @__PURE__ */ jsx("textarea", { rows: 4, value: form.message, onChange: (e) => setForm({
          ...form,
          message: e.target.value
        }), className: "input resize-none" }) }),
        error && /* @__PURE__ */ jsx("div", { className: "text-destructive text-sm bg-destructive/10 border border-destructive/30 rounded p-3", children: error }),
        success && /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-2 text-sm bg-green-50 border border-green-300 text-green-800 rounded p-3", children: [
          /* @__PURE__ */ jsx(CheckCircle2, { className: "w-5 h-5 shrink-0 mt-0.5" }),
          /* @__PURE__ */ jsx("span", { children: "Đã gửi yêu cầu báo giá thành công! Inox An Hưng sẽ liên hệ lại trong 30 phút." })
        ] }),
        /* @__PURE__ */ jsx("button", { type: "submit", disabled: sending, className: "btn-primary w-full disabled:opacity-60", children: sending ? /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(Loader2, { className: "w-5 h-5 animate-spin" }),
          " Đang gửi..."
        ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(Send, { className: "w-5 h-5" }),
          " Gửi yêu cầu báo giá"
        ] }) }),
        /* @__PURE__ */ jsxs("p", { className: "text-xs text-muted-foreground text-center", children: [
          "Yêu cầu được gửi trực tiếp tới ",
          COMPANY.email,
          "."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("style", { children: `.input { width: 100%; padding: 0.625rem 0.875rem; border: 2px solid var(--border); border-radius: 0.5rem; background: white; outline: none; transition: border-color .2s; font-size: 0.95rem; }
.input:focus { border-color: var(--primary); }` })
  ] });
}
function Field({
  label,
  children
}) {
  return /* @__PURE__ */ jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsx("span", { className: "block text-sm font-semibold mb-1.5", children: label }),
    children
  ] });
}
export {
  QuotePage as component
};
