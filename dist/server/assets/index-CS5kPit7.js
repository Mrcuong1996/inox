import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { Phone, FileText, MessageCircle, Factory, ShieldCheck, Wrench, Truck, Check } from "lucide-react";
import { h as heroImg } from "./hero-inox-CvT9NXYw.js";
import { C as COMPANY, a as products, p as project1 } from "./router-BE6LGcZK.js";
import { P as ProductCard } from "./ProductCard-CzXKNENp.js";
import "@tanstack/react-query";
import "react";
function Home() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("section", { className: "relative hero-gradient text-primary-foreground overflow-hidden", children: [
      /* @__PURE__ */ jsxs("div", { className: "container-page grid lg:grid-cols-2 gap-10 items-center py-16 md:py-24 relative z-10", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("div", { className: "inline-block px-3 py-1 rounded-full bg-white/15 text-xs font-semibold mb-5 backdrop-blur", children: "⚙ Xưởng sản xuất tại KCN Tây Bắc Ga – Thanh Hóa" }),
          /* @__PURE__ */ jsxs("h1", { className: "text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-5", children: [
            "INOX AN HƯNG",
            /* @__PURE__ */ jsx("span", { className: "block text-2xl md:text-3xl mt-3 font-semibold opacity-95", children: "Đơn vị sản xuất và gia công sản phẩm inox theo yêu cầu" })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-lg opacity-90 mb-8 max-w-xl", children: "Chuyên sản xuất nắp hố ga inox, cửa thăm hộp kỹ thuật, cửa thăm trần, nắp thăm trần và các sản phẩm inox 304 theo yêu cầu khách hàng." }),
          /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxs("a", { href: `tel:${COMPANY.phoneIntl}`, className: "btn-call", children: [
              /* @__PURE__ */ jsx(Phone, { className: "w-5 h-5" }),
              " Gọi ngay ",
              COMPANY.phone
            ] }),
            /* @__PURE__ */ jsxs(Link, { to: "/bao-gia", className: "inline-flex items-center justify-center gap-2 rounded-md bg-white text-primary px-5 py-3 font-semibold hover:bg-white/90", children: [
              /* @__PURE__ */ jsx(FileText, { className: "w-5 h-5" }),
              " Nhận báo giá"
            ] }),
            /* @__PURE__ */ jsxs("a", { href: COMPANY.zaloUrl, target: "_blank", rel: "noopener", className: "btn-zalo", children: [
              /* @__PURE__ */ jsx(MessageCircle, { className: "w-5 h-5" }),
              " Chat Zalo"
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "grid grid-cols-3 gap-4 mt-10 max-w-md", children: [{
            n: "10+",
            l: "Năm kinh nghiệm"
          }, {
            n: "1000+",
            l: "Công trình"
          }, {
            n: "100%",
            l: "Inox 304"
          }].map((s) => /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("div", { className: "text-2xl md:text-3xl font-black", children: s.n }),
            /* @__PURE__ */ jsx("div", { className: "text-xs opacity-80", children: s.l })
          ] }, s.l)) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "relative", children: /* @__PURE__ */ jsx("img", { src: heroImg, alt: "Nắp hố ga inox 304 An Hưng", width: 1600, height: 900, className: "rounded-xl shadow-2xl w-full h-auto" }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,white,transparent_40%)] pointer-events-none" })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "border-b border-border bg-secondary/50", children: /* @__PURE__ */ jsx("div", { className: "container-page grid grid-cols-2 md:grid-cols-4 gap-4 py-8", children: [{
      icon: Factory,
      t: "Sản xuất tại xưởng",
      d: "Giá tận gốc"
    }, {
      icon: ShieldCheck,
      t: "Bảo hành dài hạn",
      d: "Inox 304 chính hãng"
    }, {
      icon: Wrench,
      t: "Gia công theo yêu cầu",
      d: "Mọi kích thước"
    }, {
      icon: Truck,
      t: "Giao hàng toàn quốc",
      d: "Đóng gói kỹ"
    }].map((f) => /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsx(f.icon, { className: "w-10 h-10 text-primary shrink-0" }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "font-bold text-sm", children: f.t }),
        /* @__PURE__ */ jsx("div", { className: "text-xs text-muted-foreground", children: f.d })
      ] })
    ] }, f.t)) }) }),
    /* @__PURE__ */ jsx("section", { className: "section", children: /* @__PURE__ */ jsxs("div", { className: "container-page", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center max-w-2xl mx-auto mb-12", children: [
        /* @__PURE__ */ jsx("div", { className: "text-sm font-bold text-accent uppercase tracking-widest mb-3", children: "Sản phẩm chính" }),
        /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl font-black text-primary mb-4", children: "Danh mục sản phẩm inox 304" }),
        /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: "Các dòng sản phẩm chủ lực được sản xuất trực tiếp tại xưởng An Hưng, đảm bảo chất lượng inox 304 và gia công theo mọi kích thước yêu cầu." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6", children: products.map((p) => /* @__PURE__ */ jsx(ProductCard, { product: p }, p.slug)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "section bg-secondary/40", children: /* @__PURE__ */ jsxs("div", { className: "container-page grid lg:grid-cols-2 gap-12 items-center", children: [
      /* @__PURE__ */ jsx("img", { src: project1, alt: "Công trình lắp đặt nắp hố ga inox An Hưng", loading: "lazy", width: 1200, height: 800, className: "rounded-xl shadow-lg" }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "text-sm font-bold text-accent uppercase tracking-widest mb-3", children: "Vì sao chọn Inox An Hưng" }),
        /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl font-black text-primary mb-6", children: "Nhà sản xuất inox uy tín tại Thanh Hóa" }),
        /* @__PURE__ */ jsx("ul", { className: "space-y-3", children: ["100% inox 304 nguyên tấm – có chứng chỉ xuất xứ", "Xưởng sản xuất riêng tại KCN Tây Bắc Ga – không qua trung gian", "Gia công theo mọi kích thước, mọi yêu cầu kỹ thuật", "Đội ngũ kỹ thuật giàu kinh nghiệm, sản phẩm đạt chuẩn cơ khí chính xác", "Giao hàng toàn quốc, hỗ trợ lắp đặt tại Thanh Hóa và lân cận", "Bảo hành dài hạn, hỗ trợ kỹ thuật sau bán hàng"].map((t) => /* @__PURE__ */ jsxs("li", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsx(Check, { className: "w-5 h-5 text-accent shrink-0 mt-0.5" }),
          /* @__PURE__ */ jsx("span", { children: t })
        ] }, t)) }),
        /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
          /* @__PURE__ */ jsx(Link, { to: "/du-an", className: "btn-outline", children: "Xem công trình" }),
          /* @__PURE__ */ jsx(Link, { to: "/bao-gia", className: "btn-primary", children: "Yêu cầu báo giá" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "hero-gradient text-primary-foreground", children: /* @__PURE__ */ jsxs("div", { className: "container-page py-16 text-center", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl font-black mb-4", children: "Cần báo giá nhanh?" }),
      /* @__PURE__ */ jsx("p", { className: "text-lg opacity-90 mb-8 max-w-2xl mx-auto", children: "Gọi trực tiếp hoặc gửi yêu cầu, kỹ thuật An Hưng sẽ tư vấn và báo giá trong vòng 30 phút." }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-3 justify-center", children: [
        /* @__PURE__ */ jsxs("a", { href: `tel:${COMPANY.phoneIntl}`, className: "btn-call", children: [
          /* @__PURE__ */ jsx(Phone, { className: "w-5 h-5" }),
          " ",
          COMPANY.phone
        ] }),
        /* @__PURE__ */ jsxs("a", { href: COMPANY.zaloUrl, target: "_blank", rel: "noopener", className: "btn-zalo", children: [
          /* @__PURE__ */ jsx(MessageCircle, { className: "w-5 h-5" }),
          " Chat Zalo"
        ] }),
        /* @__PURE__ */ jsxs(Link, { to: "/bao-gia", className: "inline-flex items-center gap-2 rounded-md bg-white text-primary px-5 py-3 font-semibold hover:bg-white/90", children: [
          /* @__PURE__ */ jsx(FileText, { className: "w-5 h-5" }),
          " Gửi yêu cầu"
        ] })
      ] })
    ] }) })
  ] });
}
export {
  Home as component
};
