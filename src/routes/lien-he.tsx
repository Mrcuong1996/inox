import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Phone, Mail, MapPin, MessageCircle, Send, Clock, CheckCircle2, Loader2 } from "lucide-react";
import { COMPANY } from "@/lib/company";
import { sendEmail } from "@/lib/email";

export const Route = createFileRoute("/lien-he")({
  head: () => ({
    meta: [
      { title: "Liên hệ Inox An Hưng – Thanh Hóa" },
      { name: "description", content: "Liên hệ Inox An Hưng tại KCN Tây Bắc Ga, Thanh Hóa. Hotline 0976 036 631. Email nguyendunghuyen100690@gmail.com." },
      { property: "og:title", content: "Liên hệ | Inox An Hưng" },
      { property: "og:description", content: "Địa chỉ, hotline, email và bản đồ Inox An Hưng." },
      { property: "og:url", content: "/lien-he" },
    ],
    links: [{ rel: "canonical", href: "/lien-he" }],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  phone: z.string().trim().min(8).max(20).regex(/^[0-9+\s()-]+$/),
  email: z.string().trim().email().max(200).optional().or(z.literal("")),
  message: z.string().trim().min(1).max(1500),
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [err, setErr] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) { setErr("Vui lòng kiểm tra lại thông tin"); return; }
    setErr(null);
    setSending(true);
    try {
      await sendEmail({
        subject: `[Liên hệ website] ${form.name}`,
        from_name: form.name,
        from_phone: form.phone,
        from_email: form.email,
        message: form.message,
      });
      setSuccess(true);
      setForm({ name: "", phone: "", email: "", message: "" });
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Gửi không thành công. Vui lòng gọi hotline.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="container-page section">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="text-sm font-bold text-accent uppercase tracking-widest mb-3">Liên hệ</div>
        <h1 className="text-4xl md:text-5xl font-black text-primary mb-4">Liên hệ Inox An Hưng</h1>
        <p className="text-muted-foreground">Mọi yêu cầu báo giá, tư vấn kỹ thuật vui lòng liên hệ trực tiếp các kênh dưới đây.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        <div className="space-y-5">
          <InfoCard icon={MapPin} title="Địa chỉ xưởng">
            {COMPANY.address}
            <a href={COMPANY.mapsUrl} target="_blank" rel="noopener" className="block mt-1 text-accent font-semibold text-sm hover:underline">Xem trên Google Maps →</a>
          </InfoCard>
          <InfoCard icon={Phone} title="Hotline / Zalo">
            <a href={`tel:${COMPANY.phoneIntl}`} className="text-primary font-bold text-xl hover:underline">{COMPANY.phone}</a>
          </InfoCard>
          <InfoCard icon={Mail} title="Email">
            <a href={`mailto:${COMPANY.email}`} className="hover:underline break-all">{COMPANY.email}</a>
          </InfoCard>
          <InfoCard icon={Clock} title="Giờ làm việc">
            Thứ 2 – Thứ 7: 7:30 – 17:30<br />Chủ nhật: Liên hệ qua hotline
          </InfoCard>
          <div className="flex gap-3">
            <a href={`tel:${COMPANY.phoneIntl}`} className="btn-call flex-1"><Phone className="w-4 h-4" /> Gọi ngay</a>
            <a href={COMPANY.zaloUrl} target="_blank" rel="noopener" className="btn-zalo flex-1"><MessageCircle className="w-4 h-4" /> Zalo</a>
          </div>
        </div>

        <form onSubmit={submit} className="bg-card border border-border rounded-xl p-6 md:p-8 shadow-[var(--shadow-card)] space-y-4">
          <h2 className="text-2xl font-black text-primary mb-2">Gửi tin nhắn</h2>
          <input required placeholder="Họ và tên *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input2" />
          <input required placeholder="Số điện thoại *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input2" />
          <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input2" />
          <textarea required rows={5} placeholder="Nội dung *" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="input2 resize-none" />
          {err && <div className="text-destructive text-sm bg-destructive/10 border border-destructive/30 rounded p-3">{err}</div>}
          {success && (
            <div className="flex items-start gap-2 text-sm bg-green-50 border border-green-300 text-green-800 rounded p-3">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <span>Đã gửi liên hệ thành công! Chúng tôi sẽ phản hồi sớm nhất.</span>
            </div>
          )}
          <button type="submit" disabled={sending} className="btn-primary w-full disabled:opacity-60">
            {sending ? <><Loader2 className="w-5 h-5 animate-spin" /> Đang gửi...</> : <><Send className="w-5 h-5" /> Gửi liên hệ</>}
          </button>
        </form>
      </div>

      <div className="mt-14 rounded-xl overflow-hidden border border-border shadow-[var(--shadow-card)]">
        <iframe
          src={COMPANY.mapsEmbed}
          width="100%"
          height="450"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Bản đồ Inox An Hưng"
        />
      </div>

      <style>{`.input2 { width: 100%; padding: 0.7rem 0.95rem; border: 2px solid var(--border); border-radius: 0.5rem; background: white; outline: none; transition: border-color .2s; font-size: 0.95rem; }
.input2:focus { border-color: var(--primary); }`}</style>
    </div>
  );
}

function InfoCard({ icon: Icon, title, children }: { icon: any; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4 p-5 bg-card border border-border rounded-lg">
      <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <div className="font-bold text-primary mb-1">{title}</div>
        <div className="text-sm text-muted-foreground">{children}</div>
      </div>
    </div>
  );
}
