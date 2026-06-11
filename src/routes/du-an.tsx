import { createFileRoute } from "@tanstack/react-router";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import heroInox from "@/assets/hero-inox.jpg";

export const Route = createFileRoute("/du-an")({
  head: () => ({
    meta: [
      { title: "Dự án công trình – Inox An Hưng đã thi công" },
      { name: "description", content: "Hình ảnh các công trình thực tế đã lắp đặt nắp hố ga inox, cửa thăm kỹ thuật của Inox An Hưng tại Thanh Hóa và toàn quốc." },
      { property: "og:title", content: "Dự án công trình | Inox An Hưng" },
      { property: "og:description", content: "Công trình thực tế Inox An Hưng đã thi công." },
      { property: "og:url", content: "/du-an" },
      { property: "og:image", content: project1 },
    ],
    links: [{ rel: "canonical", href: "/du-an" }],
  }),
  component: ProjectsPage,
});

const projects = [
  { img: project1, title: "Lắp đặt nắp hố ga inox 304 – Tòa nhà thương mại", desc: "Hệ thống nắp hố ga inox 304 chịu tải 1000kg cho sân tòa nhà." },
  { img: project2, title: "Cửa thăm kỹ thuật – Tầng hầm chung cư", desc: "Cửa thăm inox 304 kích thước lớn phục vụ bảo trì hệ thống M&E." },
  { img: project3, title: "Xưởng sản xuất Inox An Hưng", desc: "Dây chuyền gia công inox CNC tại KCN Tây Bắc Ga – Thanh Hóa." },
  { img: heroInox, title: "Nắp hố ga âm sàn – Showroom thương mại", desc: "Lắp đặt nắp hố ga inox âm sàn full viền thẩm mỹ cao." },
  { img: project1, title: "Hệ thống thoát nước sân vườn", desc: "Nắp hố ga inox 600x600mm cho khu sân vườn biệt thự." },
  { img: project2, title: "Cửa thăm trần khách sạn", desc: "Cửa thăm trần inox 304 phục vụ bảo trì hệ thống PCCC, điều hòa." },
];

function ProjectsPage() {
  return (
    <div className="container-page section">
      <div className="max-w-2xl mb-10">
        <div className="text-sm font-bold text-accent uppercase tracking-widest mb-3">Dự án</div>
        <h1 className="text-4xl md:text-5xl font-black text-primary mb-4">Công trình tiêu biểu</h1>
        <p className="text-muted-foreground">
          Inox An Hưng đã cung cấp và lắp đặt sản phẩm inox cho hàng nghìn công trình
          dân dụng, thương mại và công nghiệp trên toàn quốc.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <div key={i} className="group rounded-lg overflow-hidden border border-border bg-card hover:shadow-lg transition">
            <div className="aspect-[3/2] overflow-hidden">
              <img src={p.img} alt={p.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <div className="p-5">
              <h3 className="font-bold text-primary mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
