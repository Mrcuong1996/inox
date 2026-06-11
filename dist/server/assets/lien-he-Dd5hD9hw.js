import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { z } from "zod";
import { MapPin, Phone, Mail, Clock, MessageCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { C as COMPANY } from "./router-BE6LGcZK.js";
import { s as sendEmail } from "./email-DE-iAtAq.js";
import "@tanstack/react-query";
import "@tanstack/react-router";
import "@emailjs/browser";
const schema = z.object({
  name: z.string().trim().min(1).max(100),
  phone: z.string().trim().min(8).max(20).regex(/^[0-9+\s()-]+$/),
  email: z.string().trim().email().max(200).optional().or(z.literal("")),
  message: z.string().trim().min(1).max(1500)
});
function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });
  const [err, setErr] = useState(null);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      setErr("Vui lòng kiểm tra lại thông tin");
      return;
    }
    setErr(null);
    setSending(true);
    try {
      await sendEmail({
        subject: `[Liên hệ website] ${form.name}`,
        from_name: form.name,
        from_phone: form.phone,
        from_email: form.email,
        message: form.message
      });
      setSuccess(true);
      setForm({
        name: "",
        phone: "",
        email: "",
        message: ""
      });
    } catch (e2) {
      setErr(e2 instanceof Error ? e2.message : "Gửi không thành công. Vui lòng gọi hotline.");
    } finally {
      setSending(false);
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "container-page section", children: [
    /* @__PURE__ */ jsxs("div", { className: "text-center max-w-2xl mx-auto mb-12", children: [
      /* @__PURE__ */ jsx("div", { className: "text-sm font-bold text-accent uppercase tracking-widest mb-3", children: "Liên hệ" }),
      /* @__PURE__ */ jsx("h1", { className: "text-4xl md:text-5xl font-black text-primary mb-4", children: "Liên hệ Inox An Hưng" }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: "Mọi yêu cầu báo giá, tư vấn kỹ thuật vui lòng liên hệ trực tiếp các kênh dưới đây." })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid lg:grid-cols-2 gap-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "space-y-5", children: [
        /* @__PURE__ */ jsxs(InfoCard, { icon: MapPin, title: "Địa chỉ xưởng", children: [
          COMPANY.address,
          /* @__PURE__ */ jsx("a", { href: COMPANY.mapsUrl, target: "_blank", rel: "noopener", className: "block mt-1 text-accent font-semibold text-sm hover:underline", children: "Xem trên Google Maps →" })
        ] }),
        /* @__PURE__ */ jsx(InfoCard, { icon: Phone, title: "Hotline / Zalo", children: /* @__PURE__ */ jsx("a", { href: `tel:${COMPANY.phoneIntl}`, className: "text-primary font-bold text-xl hover:underline", children: COMPANY.phone }) }),
        /* @__PURE__ */ jsx(InfoCard, { icon: Mail, title: "Email", children: /* @__PURE__ */ jsx("a", { href: `mailto:${COMPANY.email}`, className: "hover:underline break-all", children: COMPANY.email }) }),
        /* @__PURE__ */ jsxs(InfoCard, { icon: Clock, title: "Giờ làm việc", children: [
          "Thứ 2 – Thứ 7: 7:30 – 17:30",
          /* @__PURE__ */ jsx("br", {}),
          "Chủ nhật: Liên hệ qua hotline"
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxs("a", { href: `tel:${COMPANY.phoneIntl}`, className: "btn-call flex-1", children: [
            /* @__PURE__ */ jsx(Phone, { className: "w-4 h-4" }),
            " Gọi ngay"
          ] }),
          /* @__PURE__ */ jsxs("a", { href: COMPANY.zaloUrl, target: "_blank", rel: "noopener", className: "btn-zalo flex-1", children: [
            /* @__PURE__ */ jsx(MessageCircle, { className: "w-4 h-4" }),
            " Zalo"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "bg-card border border-border rounded-xl p-6 md:p-8 shadow-[var(--shadow-card)] space-y-4", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-2xl font-black text-primary mb-2", children: "Gửi tin nhắn" }),
        /* @__PURE__ */ jsx("input", { required: true, placeholder: "Họ và tên *", value: form.name, onChange: (e) => setForm({
          ...form,
          name: e.target.value
        }), className: "input2" }),
        /* @__PURE__ */ jsx("input", { required: true, placeholder: "Số điện thoại *", value: form.phone, onChange: (e) => setForm({
          ...form,
          phone: e.target.value
        }), className: "input2" }),
        /* @__PURE__ */ jsx("input", { type: "email", placeholder: "Email", value: form.email, onChange: (e) => setForm({
          ...form,
          email: e.target.value
        }), className: "input2" }),
        /* @__PURE__ */ jsx("textarea", { required: true, rows: 5, placeholder: "Nội dung *", value: form.message, onChange: (e) => setForm({
          ...form,
          message: e.target.value
        }), className: "input2 resize-none" }),
        err && /* @__PURE__ */ jsx("div", { className: "text-destructive text-sm bg-destructive/10 border border-destructive/30 rounded p-3", children: err }),
        success && /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-2 text-sm bg-green-50 border border-green-300 text-green-800 rounded p-3", children: [
          /* @__PURE__ */ jsx(CheckCircle2, { className: "w-5 h-5 shrink-0 mt-0.5" }),
          /* @__PURE__ */ jsx("span", { children: "Đã gửi liên hệ thành công! Chúng tôi sẽ phản hồi sớm nhất." })
        ] }),
        /* @__PURE__ */ jsx("button", { type: "submit", disabled: sending, className: "btn-primary w-full disabled:opacity-60", children: sending ? /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(Loader2, { className: "w-5 h-5 animate-spin" }),
          " Đang gửi..."
        ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(Send, { className: "w-5 h-5" }),
          " Gửi liên hệ"
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-14 rounded-xl overflow-hidden border border-border shadow-[var(--shadow-card)]", children: /* @__PURE__ */ jsx("iframe", { src: COMPANY.mapsEmbed, width: "100%", height: "450", style: {
      border: 0
    }, loading: "lazy", referrerPolicy: "no-referrer-when-downgrade", title: "Bản đồ Inox An Hưng" }) }),
    /* @__PURE__ */ jsx("style", { children: `.input2 { width: 100%; padding: 0.7rem 0.95rem; border: 2px solid var(--border); border-radius: 0.5rem; background: white; outline: none; transition: border-color .2s; font-size: 0.95rem; }
.input2:focus { border-color: var(--primary); }` })
  ] });
}
function InfoCard({
  icon: Icon,
  title,
  children
}) {
  return /* @__PURE__ */ jsxs("div", { className: "flex gap-4 p-5 bg-card border border-border rounded-lg", children: [
    /* @__PURE__ */ jsx("div", { className: "w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsx(Icon, { className: "w-6 h-6" }) }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("div", { className: "font-bold text-primary mb-1", children: title }),
      /* @__PURE__ */ jsx("div", { className: "text-sm text-muted-foreground", children })
    ] })
  ] });
}
export {
  ContactPage as component
};
