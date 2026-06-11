import { Link } from "@tanstack/react-router";
import { Phone, MessageCircle, ShoppingCart, Menu, X } from "lucide-react";
import { useState } from "react";
import { COMPANY } from "@/lib/company";
import { useCart } from "@/lib/cart";

const navItems = [
  { to: "/", label: "Trang chủ" },
  { to: "/san-pham", label: "Sản phẩm" },
  { to: "/du-an", label: "Dự án công trình" },
  { to: "/bao-gia", label: "Báo giá" },
  { to: "/lien-he", label: "Liên hệ" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-border shadow-sm">
      <div className="container-page">
        {/* Top bar */}
        <div className="hidden md:flex items-center justify-between py-2 text-sm border-b border-border/60">
          <span className="text-muted-foreground">
            Đơn vị sản xuất & gia công inox theo yêu cầu tại Thanh Hóa
          </span>
          <div className="flex items-center gap-4">
            <a href={`mailto:${COMPANY.email}`} className="text-muted-foreground hover:text-primary">
              {COMPANY.email}
            </a>
          </div>
        </div>

        {/* Main bar */}
        <div className="flex items-center justify-between py-3 md:py-4 gap-4">
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <div className="w-11 h-11 rounded-md steel-gradient flex items-center justify-center font-black text-primary text-lg shadow-sm">
              AH
            </div>
            <div className="leading-tight">
              <div className="font-black text-primary text-lg md:text-xl">INOX AN HƯNG</div>
              <div className="text-[11px] md:text-xs text-muted-foreground">
                Sản xuất & gia công inox 304
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeProps={{ className: "text-primary bg-secondary" }}
                className="px-3 py-2 rounded-md text-sm font-semibold text-foreground hover:text-primary hover:bg-secondary transition"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${COMPANY.phoneIntl}`}
              className="hidden sm:flex items-center gap-2 btn-call !py-2 !px-3 text-sm"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden md:inline">{COMPANY.phone}</span>
            </a>
            <a
              href={COMPANY.zaloUrl}
              target="_blank"
              rel="noopener"
              className="hidden sm:flex btn-zalo !py-2 !px-3 text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden md:inline">Zalo</span>
            </a>
            <Link
              to="/gio-hang"
              className="relative p-2 rounded-md hover:bg-secondary"
              aria-label="Giỏ hàng"
            >
              <ShoppingCart className="w-5 h-5 text-primary" />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {count}
                </span>
              )}
            </Link>
            <button
              className="lg:hidden p-2 rounded-md hover:bg-secondary"
              onClick={() => setOpen(!open)}
              aria-label="Menu"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="lg:hidden pb-3 flex flex-col gap-1 border-t border-border pt-3">
            {navItems.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                activeProps={{ className: "text-primary bg-secondary" }}
                className="px-3 py-2 rounded-md text-sm font-semibold hover:bg-secondary"
              >
                {n.label}
              </Link>
            ))}
            <a href={`tel:${COMPANY.phoneIntl}`} className="btn-call mt-2 text-sm">
              <Phone className="w-4 h-4" /> Gọi {COMPANY.phone}
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
