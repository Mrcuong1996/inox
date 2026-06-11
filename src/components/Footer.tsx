import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin } from "lucide-react";
import { COMPANY } from "@/lib/company";
import { products } from "@/lib/products";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-20">
      <div className="container-page py-14 grid md:grid-cols-4 gap-10">
        <div>
          <div className="font-black text-xl mb-3">INOX AN HƯNG</div>
          <p className="text-sm opacity-90 leading-relaxed">
            {COMPANY.name}. Chuyên sản xuất và gia công nắp hố ga inox, cửa thăm
            kỹ thuật và sản phẩm inox theo yêu cầu tại Thanh Hóa.
          </p>
        </div>
        <div>
          <h3 className="font-bold mb-3">Sản phẩm</h3>
          <ul className="space-y-2 text-sm opacity-90">
            {products.map((p) => (
              <li key={p.slug}>
                <Link to="/san-pham/$slug" params={{ slug: p.slug }} className="hover:underline">
                  {p.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-3">Liên kết</h3>
          <ul className="space-y-2 text-sm opacity-90">
            <li><Link to="/" className="hover:underline">Trang chủ</Link></li>
            <li><Link to="/du-an" className="hover:underline">Dự án công trình</Link></li>
            <li><Link to="/bao-gia" className="hover:underline">Yêu cầu báo giá</Link></li>
            <li><Link to="/lien-he" className="hover:underline">Liên hệ</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-3">Liên hệ</h3>
          <ul className="space-y-3 text-sm opacity-90">
            <li className="flex gap-2"><MapPin className="w-4 h-4 mt-0.5 shrink-0" /><span>{COMPANY.address}</span></li>
            <li className="flex gap-2"><Phone className="w-4 h-4 shrink-0" /><a href={`tel:${COMPANY.phoneIntl}`} className="hover:underline">{COMPANY.phone}</a></li>
            <li className="flex gap-2"><Mail className="w-4 h-4 shrink-0" /><a href={`mailto:${COMPANY.email}`} className="hover:underline break-all">{COMPANY.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15 py-4 text-center text-xs opacity-80">
        © {new Date().getFullYear()} {COMPANY.name}. Mọi quyền được bảo lưu.
      </div>
    </footer>
  );
}
