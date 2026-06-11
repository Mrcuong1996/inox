import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Trash2, Send, ShoppingBag, CheckCircle2, Loader2 } from "lucide-react";
import { useCart } from "@/lib/cart";
import { COMPANY } from "@/lib/company";
import { sendEmail } from "@/lib/email";

export const Route = createFileRoute("/gio-hang")({
  head: () => ({
    meta: [
      { title: "Giỏ hàng – Gửi đơn đặt hàng | Inox An Hưng" },
      { name: "description", content: "Giỏ hàng của bạn tại Inox An Hưng. Gửi đơn đặt hàng nhanh tới email công ty." },
      { name: "robots", content: "noindex, follow" },
      { property: "og:title", content: "Giỏ hàng | Inox An Hưng" },
      { property: "og:description", content: "Đặt hàng và gửi yêu cầu báo giá nhanh." },
      { property: "og:url", content: "/gio-hang" },
    ],
    links: [{ rel: "canonical", href: "/gio-hang" }],
  }),
  component: CartPage,
});

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  phone: z.string().trim().min(8).max(20).regex(/^[0-9+\s()-]+$/),
  address: z.string().trim().min(1).max(300),
  note: z.string().trim().max(1500).optional(),
});

function CartPage() {
  const { items, updateQty, remove, clear } = useCart();
  const [form, setForm] = useState({ name: "", phone: "", address: "", note: "" });
  const [err, setErr] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) { setErr("Giỏ hàng đang trống"); return; }
    const r = schema.safeParse(form);
    if (!r.success) { setErr("Vui lòng điền đầy đủ thông tin"); return; }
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
        message,
      });
      setSuccess(true);
      clear();
      setForm({ name: "", phone: "", address: "", note: "" });
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Gửi không thành công. Vui lòng gọi hotline.");
    } finally {
      setSending(false);
    }
  };

  if (success) {
    return (
      <div className="container-page section text-center max-w-lg mx-auto">
        <CheckCircle2 className="w-20 h-20 mx-auto text-green-600 mb-4" />
        <h1 className="text-3xl font-black text-primary mb-3">Đã gửi đơn hàng!</h1>
        <p className="text-muted-foreground mb-6">Inox An Hưng đã nhận được đơn đặt hàng của bạn và sẽ liên hệ xác nhận sớm nhất.</p>
        <Link to="/san-pham" className="btn-primary">Tiếp tục xem sản phẩm</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-page section text-center">
        <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <h1 className="text-3xl font-black text-primary mb-3">Giỏ hàng trống</h1>
        <p className="text-muted-foreground mb-6">Bạn chưa thêm sản phẩm nào vào giỏ.</p>
        <Link to="/san-pham" className="btn-primary">Xem sản phẩm</Link>
      </div>
    );
  }

  return (
    <div className="container-page section">
      <h1 className="text-4xl font-black text-primary mb-8">Giỏ hàng</h1>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-3">
          {items.map((i) => (
            <div key={i.slug + i.size} className="flex flex-wrap items-center gap-4 bg-card border border-border rounded-lg p-4">
              <div className="flex-1 min-w-[200px]">
                <div className="font-bold text-primary">{i.name}</div>
                <div className="text-sm text-muted-foreground">Kích thước: {i.size}</div>
              </div>
              <div className="flex items-center border-2 border-border rounded">
                <button onClick={() => updateQty(i.slug, i.size, i.quantity - 1)} className="px-3 py-1.5 hover:bg-secondary">−</button>
                <span className="w-12 text-center font-semibold">{i.quantity}</span>
                <button onClick={() => updateQty(i.slug, i.size, i.quantity + 1)} className="px-3 py-1.5 hover:bg-secondary">+</button>
              </div>
              <button onClick={() => remove(i.slug, i.size)} className="p-2 text-destructive hover:bg-destructive/10 rounded" aria-label="Xóa">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
          <button onClick={clear} className="text-sm text-muted-foreground hover:text-destructive">Xóa toàn bộ giỏ hàng</button>
        </div>

        <form onSubmit={submit} className="bg-card border border-border rounded-xl p-6 shadow-[var(--shadow-card)] space-y-4 h-fit">
          <h2 className="text-xl font-black text-primary">Thông tin đặt hàng</h2>
          <input required placeholder="Họ và tên *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input3" />
          <input required placeholder="Số điện thoại *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input3" />
          <input required placeholder="Địa chỉ giao hàng *" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="input3" />
          <textarea rows={3} placeholder="Ghi chú" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} className="input3 resize-none" />
          {err && <div className="text-destructive text-sm bg-destructive/10 border border-destructive/30 rounded p-3">{err}</div>}
          <button type="submit" disabled={sending} className="btn-primary w-full disabled:opacity-60">
            {sending ? <><Loader2 className="w-5 h-5 animate-spin" /> Đang gửi...</> : <><Send className="w-5 h-5" /> Gửi đơn đặt hàng</>}
          </button>
          <p className="text-xs text-muted-foreground text-center">Đơn hàng được gửi trực tiếp tới {COMPANY.email}</p>
        </form>
      </div>
      <style>{`.input3 { width: 100%; padding: 0.65rem 0.9rem; border: 2px solid var(--border); border-radius: 0.5rem; background: white; outline: none; font-size: 0.95rem; }
.input3:focus { border-color: var(--primary); }`}</style>
    </div>
  );
}
