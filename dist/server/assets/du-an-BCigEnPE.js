import { jsxs, jsx } from "react/jsx-runtime";
import { p as project1 } from "./router-BE6LGcZK.js";
import { h as heroImg } from "./hero-inox-CvT9NXYw.js";
import "@tanstack/react-query";
import "@tanstack/react-router";
import "react";
import "lucide-react";
const project2 = "/assets/project-2-C4_DZDaR.jpg";
const project3 = "/assets/project-3-BIZhc4fu.jpg";
const projects = [{
  img: project1,
  title: "Lắp đặt nắp hố ga inox 304 – Tòa nhà thương mại",
  desc: "Hệ thống nắp hố ga inox 304 chịu tải 1000kg cho sân tòa nhà."
}, {
  img: project2,
  title: "Cửa thăm kỹ thuật – Tầng hầm chung cư",
  desc: "Cửa thăm inox 304 kích thước lớn phục vụ bảo trì hệ thống M&E."
}, {
  img: project3,
  title: "Xưởng sản xuất Inox An Hưng",
  desc: "Dây chuyền gia công inox CNC tại KCN Tây Bắc Ga – Thanh Hóa."
}, {
  img: heroImg,
  title: "Nắp hố ga âm sàn – Showroom thương mại",
  desc: "Lắp đặt nắp hố ga inox âm sàn full viền thẩm mỹ cao."
}, {
  img: project1,
  title: "Hệ thống thoát nước sân vườn",
  desc: "Nắp hố ga inox 600x600mm cho khu sân vườn biệt thự."
}, {
  img: project2,
  title: "Cửa thăm trần khách sạn",
  desc: "Cửa thăm trần inox 304 phục vụ bảo trì hệ thống PCCC, điều hòa."
}];
function ProjectsPage() {
  return /* @__PURE__ */ jsxs("div", { className: "container-page section", children: [
    /* @__PURE__ */ jsxs("div", { className: "max-w-2xl mb-10", children: [
      /* @__PURE__ */ jsx("div", { className: "text-sm font-bold text-accent uppercase tracking-widest mb-3", children: "Dự án" }),
      /* @__PURE__ */ jsx("h1", { className: "text-4xl md:text-5xl font-black text-primary mb-4", children: "Công trình tiêu biểu" }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: "Inox An Hưng đã cung cấp và lắp đặt sản phẩm inox cho hàng nghìn công trình dân dụng, thương mại và công nghiệp trên toàn quốc." })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6", children: projects.map((p, i) => /* @__PURE__ */ jsxs("div", { className: "group rounded-lg overflow-hidden border border-border bg-card hover:shadow-lg transition", children: [
      /* @__PURE__ */ jsx("div", { className: "aspect-[3/2] overflow-hidden", children: /* @__PURE__ */ jsx("img", { src: p.img, alt: p.title, loading: "lazy", className: "w-full h-full object-cover group-hover:scale-105 transition duration-500" }) }),
      /* @__PURE__ */ jsxs("div", { className: "p-5", children: [
        /* @__PURE__ */ jsx("h3", { className: "font-bold text-primary mb-2", children: p.title }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: p.desc })
      ] })
    ] }, i)) })
  ] });
}
export {
  ProjectsPage as component
};
