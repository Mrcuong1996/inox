import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, MessageCircle, FileText, Check, Factory, ShieldCheck, Wrench, Truck } from "lucide-react";
import heroImg from "@/assets/hero-inox.jpg";
import project1 from "@/assets/project-1.jpg";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { COMPANY } from "@/lib/company";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Inox An Hưng – Sản xuất nắp hố ga inox 304, cửa thăm kỹ thuật tại Thanh Hóa" },
      {
        name: "description",
        content:
          "Inox An Hưng chuyên sản xuất nắp hố ga inox 304, cửa thăm hộp kỹ thuật, cửa thăm trần, nắp thăm trần và gia công inox theo yêu cầu. Báo giá tận xưởng – Hotline 0976 036 631.",
      },
      { property: "og:title", content: "Inox An Hưng – Sản xuất nắp hố ga inox 304" },
      {
        property: "og:description",
        content: "Gia công inox 304 theo yêu cầu tại Thanh Hóa. Chịu tải 500–1000kg, gioăng kín khít.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative hero-gradient text-primary-foreground overflow-hidden">
        <div className="container-page grid lg:grid-cols-2 gap-10 items-center py-16 md:py-24 relative z-10">
          <div>
            <div className="inline-block px-3 py-1 rounded-full bg-white/15 text-xs font-semibold mb-5 backdrop-blur">
              ⚙ Xưởng sản xuất tại KCN Tây Bắc Ga – Thanh Hóa
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-5">
              INOX AN HƯNG
              <span className="block text-2xl md:text-3xl mt-3 font-semibold opacity-95">
                Đơn vị sản xuất và gia công sản phẩm inox theo yêu cầu
              </span>
            </h1>
            <p className="text-lg opacity-90 mb-8 max-w-xl">
              Chuyên sản xuất nắp hố ga inox, cửa thăm hộp kỹ thuật, cửa thăm trần,
              nắp thăm trần và các sản phẩm inox 304 theo yêu cầu khách hàng.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={`tel:${COMPANY.phoneIntl}`} className="btn-call">
                <Phone className="w-5 h-5" /> Gọi ngay {COMPANY.phone}
              </a>
              <Link to="/bao-gia" className="inline-flex items-center justify-center gap-2 rounded-md bg-white text-primary px-5 py-3 font-semibold hover:bg-white/90">
                <FileText className="w-5 h-5" /> Nhận báo giá
              </Link>
              <a href={COMPANY.zaloUrl} target="_blank" rel="noopener" className="btn-zalo">
                <MessageCircle className="w-5 h-5" /> Chat Zalo
              </a>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-10 max-w-md">
              {[
                { n: "10+", l: "Năm kinh nghiệm" },
                { n: "1000+", l: "Công trình" },
                { n: "100%", l: "Inox 304" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-2xl md:text-3xl font-black">{s.n}</div>
                  <div className="text-xs opacity-80">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src={heroImg}
              alt="Nắp hố ga inox 304 An Hưng"
              width={1600}
              height={900}
              className="rounded-xl shadow-2xl w-full h-auto"
            />
          </div>
        </div>
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,white,transparent_40%)] pointer-events-none" />
      </section>

      {/* Features bar */}
      <section className="border-b border-border bg-secondary/50">
        <div className="container-page grid grid-cols-2 md:grid-cols-4 gap-4 py-8">
          {[
            { icon: Factory, t: "Sản xuất tại xưởng", d: "Giá tận gốc" },
            { icon: ShieldCheck, t: "Bảo hành dài hạn", d: "Inox 304 chính hãng" },
            { icon: Wrench, t: "Gia công theo yêu cầu", d: "Mọi kích thước" },
            { icon: Truck, t: "Giao hàng toàn quốc", d: "Đóng gói kỹ" },
          ].map((f) => (
            <div key={f.t} className="flex items-center gap-3">
              <f.icon className="w-10 h-10 text-primary shrink-0" />
              <div>
                <div className="font-bold text-sm">{f.t}</div>
                <div className="text-xs text-muted-foreground">{f.d}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="section">
        <div className="container-page">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-sm font-bold text-accent uppercase tracking-widest mb-3">Sản phẩm chính</div>
            <h2 className="text-3xl md:text-4xl font-black text-primary mb-4">
              Danh mục sản phẩm inox 304
            </h2>
            <p className="text-muted-foreground">
              Các dòng sản phẩm chủ lực được sản xuất trực tiếp tại xưởng An Hưng,
              đảm bảo chất lượng inox 304 và gia công theo mọi kích thước yêu cầu.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="section bg-secondary/40">
        <div className="container-page grid lg:grid-cols-2 gap-12 items-center">
          <img src={project1} alt="Công trình lắp đặt nắp hố ga inox An Hưng" loading="lazy" width={1200} height={800} className="rounded-xl shadow-lg" />
          <div>
            <div className="text-sm font-bold text-accent uppercase tracking-widest mb-3">Vì sao chọn Inox An Hưng</div>
            <h2 className="text-3xl md:text-4xl font-black text-primary mb-6">
              Nhà sản xuất inox uy tín tại Thanh Hóa
            </h2>
            <ul className="space-y-3">
              {[
                "100% inox 304 nguyên tấm – có chứng chỉ xuất xứ",
                "Xưởng sản xuất riêng tại KCN Tây Bắc Ga – không qua trung gian",
                "Gia công theo mọi kích thước, mọi yêu cầu kỹ thuật",
                "Đội ngũ kỹ thuật giàu kinh nghiệm, sản phẩm đạt chuẩn cơ khí chính xác",
                "Giao hàng toàn quốc, hỗ trợ lắp đặt tại Thanh Hóa và lân cận",
                "Bảo hành dài hạn, hỗ trợ kỹ thuật sau bán hàng",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/du-an" className="btn-outline">Xem công trình</Link>
              <Link to="/bao-gia" className="btn-primary">Yêu cầu báo giá</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="hero-gradient text-primary-foreground">
        <div className="container-page py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-4">Cần báo giá nhanh?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Gọi trực tiếp hoặc gửi yêu cầu, kỹ thuật An Hưng sẽ tư vấn và báo giá trong vòng 30 phút.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href={`tel:${COMPANY.phoneIntl}`} className="btn-call"><Phone className="w-5 h-5" /> {COMPANY.phone}</a>
            <a href={COMPANY.zaloUrl} target="_blank" rel="noopener" className="btn-zalo"><MessageCircle className="w-5 h-5" /> Chat Zalo</a>
            <Link to="/bao-gia" className="inline-flex items-center gap-2 rounded-md bg-white text-primary px-5 py-3 font-semibold hover:bg-white/90"><FileText className="w-5 h-5" /> Gửi yêu cầu</Link>
          </div>
        </div>
      </section>
    </>
  );
}
