import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { products } from "@/lib/products";
import { COMPANY } from "@/lib/company";
import { Phone, MessageCircle, Send, CheckCircle2, Loader2 } from "lucide-react";
import { sendEmail } from "@/lib/email";

export const Route = createFileRoute("/bao-gia")({
  head: () => ({
    meta: [
      { title: "Yêu cầu báo giá inox 304 – Inox An Hưng" },
      { name: "description", content: "Gửi yêu cầu báo giá nắp hố ga inox, cửa thăm kỹ thuật, cửa thăm trần inox 304 tại Inox An Hưng. Báo giá nhanh trong 30 phút." },
      { property: "og:title", content: "Yêu cầu báo giá | Inox An Hưng" },
      { property: "og:description", content: "Báo giá nhanh sản phẩm inox 304 theo yêu cầu." },
      { property: "og:url", content: "/bao-gia" },
    ],
    links: [{ rel: "canonical", href: "/bao-gia" }],
  }),
  component: QuotePage,
});

const schema = z.object({
  name: z.string().trim().min(1, "Vui lòng nhập họ tên").max(100),
  phone: z.string().trim().min(8, "Số điện thoại không hợp lệ").max(20).regex(/^[0-9+\s()-]+$/, "Số điện thoại không hợp lệ"),
  email: z.string().trim().email("Email không hợp lệ").max(200).optional().or(z.literal("")),
  address: z.string().trim().max(300).optional(),
  product: z.string().min(1, "Vui lòng chọn sản phẩm"),
  size: z.string().max(100).optional(),
  quantity: z.string().max(50).optional(),
  message: z.string().trim().max(1500).optional(),
});

function QuotePage() {
  const [form, setForm] = useState({
    name: "", phone: "", email: "", address: "",
    product: products[0].name, size: "", quantity: "", message: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const selected = products.find((p) => p.name === form.product) ?? products[0];

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Thông tin chưa hợp lệ");
      return;
    }
    setError(null);
    setSending(true);
    const subject = `[Yêu cầu báo giá] ${form.product} – ${form.name}`;
    const message = [
      `Sản phẩm: ${form.product}`,
      `Kích thước: ${form.size || "(yêu cầu tư vấn)"}`,
      `Số lượng: ${form.quantity || "(yêu cầu tư vấn)"}`,
      ``,
      `Yêu cầu thêm:`,
      form.message || "(không có)",
    ].join("\n");
    try {
      await sendEmail({
        subject,
        from_name: form.name,
        from_phone: form.phone,
        from_email: form.email,
        from_address: form.address,
        message,
      });
      setSuccess(true);
      setForm({ name: "", phone: "", email: "", address: "", product: products[0].name, size: "", quantity: "", message: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gửi không thành công. Vui lòng gọi hotline.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="container-page section">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="text-sm font-bold text-accent uppercase tracking-widest mb-3">Báo giá</div>
          <h1 className="text-4xl md:text-5xl font-black text-primary mb-4">Yêu cầu báo giá</h1>
          <p className="text-muted-foreground">
            Điền thông tin bên dưới, Inox An Hưng sẽ phản hồi báo giá trong vòng 30 phút trong giờ làm việc.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-3 mb-6">
          <a href={`tel:${COMPANY.phoneIntl}`} className="btn-call"><Phone className="w-4 h-4" /> Gọi {COMPANY.phone}</a>
          <a href={COMPANY.zaloUrl} target="_blank" rel="noopener" className="btn-zalo"><MessageCircle className="w-4 h-4" /> Chat Zalo</a>
          <a href={`mailto:${COMPANY.email}`} className="btn-outline">Email báo giá</a>
        </div>

        <form onSubmit={submit} className="bg-card border border-border rounded-xl p-6 md:p-8 shadow-[var(--shadow-card)] space-y-5">
          <div className="grid md:grid-cols-2 gap-5">
            <Field label="Họ và tên *">
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" />
            </Field>
            <Field label="Số điện thoại *">
              <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input" />
            </Field>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            <Field label="Email">
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input" />
            </Field>
            <Field label="Địa chỉ">
              <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="input" />
            </Field>
          </div>
          <Field label="Sản phẩm *">
            <select value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value, size: "" })} className="input">
              {products.map((p) => <option key={p.slug} value={p.name}>{p.name}</option>)}
            </select>
          </Field>
          <div className="grid md:grid-cols-2 gap-5">
            <Field label="Kích thước">
              <select value={form.size} onChange={(e) => setForm({ ...form, size: e.target.value })} className="input">
                <option value="">-- Chọn kích thước --</option>
                {selected.sizes.map((s) => <option key={s} value={s}>{s}</option>)}
                <option value="Khác (ghi rõ trong yêu cầu)">Khác (ghi rõ trong yêu cầu)</option>
              </select>
            </Field>
            <Field label="Số lượng">
              <input value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} placeholder="VD: 10 cái" className="input" />
            </Field>
          </div>
          <Field label="Yêu cầu kỹ thuật / Ghi chú">
            <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="input resize-none" />
          </Field>

          {error && <div className="text-destructive text-sm bg-destructive/10 border border-destructive/30 rounded p-3">{error}</div>}
          {success && (
            <div className="flex items-start gap-2 text-sm bg-green-50 border border-green-300 text-green-800 rounded p-3">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <span>Đã gửi yêu cầu báo giá thành công! Inox An Hưng sẽ liên hệ lại trong 30 phút.</span>
            </div>
          )}

          <button type="submit" disabled={sending} className="btn-primary w-full disabled:opacity-60">
            {sending ? <><Loader2 className="w-5 h-5 animate-spin" /> Đang gửi...</> : <><Send className="w-5 h-5" /> Gửi yêu cầu báo giá</>}
          </button>
          <p className="text-xs text-muted-foreground text-center">
            Yêu cầu được gửi trực tiếp tới {COMPANY.email}.
          </p>
        </form>
      </div>

      <style>{`.input { width: 100%; padding: 0.625rem 0.875rem; border: 2px solid var(--border); border-radius: 0.5rem; background: white; outline: none; transition: border-color .2s; font-size: 0.95rem; }
.input:focus { border-color: var(--primary); }`}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold mb-1.5">{label}</span>
      {children}
    </label>
  );
}
