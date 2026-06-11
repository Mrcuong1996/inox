import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { Link, createRootRouteWithContext, useRouter, Outlet, HeadContent, Scripts, createFileRoute, lazyRouteComponent, notFound, createRouter } from "@tanstack/react-router";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { useState, useEffect, createContext, useContext } from "react";
import { Phone, MessageCircle, ShoppingCart, X, Menu, MapPin, Mail } from "lucide-react";
const appCss = "/assets/styles-Byo5_Qd1.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
const COMPANY = {
  name: "Công ty Cổ phần Thương mại & Sản xuất An Hưng",
  brand: "INOX AN HƯNG",
  address: "Lô 10 Khu Công Nghiệp Tây Bắc Ga, Phường Đông Thọ, Thành phố Thanh Hóa, Tỉnh Thanh Hóa",
  phone: "0976 036 631",
  phoneIntl: "+84976036631",
  email: "nguyendunghuyen100690@gmail.com",
  zaloUrl: "https://zalo.me/0976036631",
  messengerUrl: "https://m.me/",
  mapsUrl: "https://www.google.com/maps/place/Inox+An+H%C6%B0ng+%E2%80%93+Gia+C%C3%B4ng+Inox/",
  mapsEmbed: "https://www.google.com/maps?q=Inox+An+Hung+Gia+Cong+Inox+Thanh+Hoa&output=embed"
};
const CartContext = createContext(null);
const STORAGE_KEY = "inox-anhung-cart";
function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
    }
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
    }
  }, [items]);
  const addItem = (item) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.slug === item.slug && i.size === item.size);
      if (existing) {
        return prev.map(
          (i) => i.slug === item.slug && i.size === item.size ? { ...i, quantity: i.quantity + item.quantity } : i
        );
      }
      return [...prev, item];
    });
  };
  const updateQty = (slug, size, qty) => {
    setItems(
      (prev) => prev.map((i) => i.slug === slug && i.size === size ? { ...i, quantity: Math.max(1, qty) } : i)
    );
  };
  const remove = (slug, size) => {
    setItems((prev) => prev.filter((i) => !(i.slug === slug && i.size === size)));
  };
  const clear = () => setItems([]);
  const count = items.reduce((s, i) => s + i.quantity, 0);
  return /* @__PURE__ */ jsx(CartContext.Provider, { value: { items, addItem, updateQty, remove, clear, count }, children });
}
function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
const navItems = [
  { to: "/", label: "Trang chủ" },
  { to: "/san-pham", label: "Sản phẩm" },
  { to: "/du-an", label: "Dự án công trình" },
  { to: "/bao-gia", label: "Báo giá" },
  { to: "/lien-he", label: "Liên hệ" }
];
function Header() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  return /* @__PURE__ */ jsx("header", { className: "sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-border shadow-sm", children: /* @__PURE__ */ jsxs("div", { className: "container-page", children: [
    /* @__PURE__ */ jsxs("div", { className: "hidden md:flex items-center justify-between py-2 text-sm border-b border-border/60", children: [
      /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: "Đơn vị sản xuất & gia công inox theo yêu cầu tại Thanh Hóa" }),
      /* @__PURE__ */ jsx("div", { className: "flex items-center gap-4", children: /* @__PURE__ */ jsx("a", { href: `mailto:${COMPANY.email}`, className: "text-muted-foreground hover:text-primary", children: COMPANY.email }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between py-3 md:py-4 gap-4", children: [
      /* @__PURE__ */ jsxs(Link, { to: "/", className: "flex items-center gap-3 shrink-0", children: [
        /* @__PURE__ */ jsx("div", { className: "w-11 h-11 rounded-md steel-gradient flex items-center justify-center font-black text-primary text-lg shadow-sm", children: "AH" }),
        /* @__PURE__ */ jsxs("div", { className: "leading-tight", children: [
          /* @__PURE__ */ jsx("div", { className: "font-black text-primary text-lg md:text-xl", children: "INOX AN HƯNG" }),
          /* @__PURE__ */ jsx("div", { className: "text-[11px] md:text-xs text-muted-foreground", children: "Sản xuất & gia công inox 304" })
        ] })
      ] }),
      /* @__PURE__ */ jsx("nav", { className: "hidden lg:flex items-center gap-1", children: navItems.map((n) => /* @__PURE__ */ jsx(
        Link,
        {
          to: n.to,
          activeProps: { className: "text-primary bg-secondary" },
          className: "px-3 py-2 rounded-md text-sm font-semibold text-foreground hover:text-primary hover:bg-secondary transition",
          children: n.label
        },
        n.to
      )) }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxs(
          "a",
          {
            href: `tel:${COMPANY.phoneIntl}`,
            className: "hidden sm:flex items-center gap-2 btn-call !py-2 !px-3 text-sm",
            children: [
              /* @__PURE__ */ jsx(Phone, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsx("span", { className: "hidden md:inline", children: COMPANY.phone })
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          "a",
          {
            href: COMPANY.zaloUrl,
            target: "_blank",
            rel: "noopener",
            className: "hidden sm:flex btn-zalo !py-2 !px-3 text-sm",
            children: [
              /* @__PURE__ */ jsx(MessageCircle, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsx("span", { className: "hidden md:inline", children: "Zalo" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          Link,
          {
            to: "/gio-hang",
            className: "relative p-2 rounded-md hover:bg-secondary",
            "aria-label": "Giỏ hàng",
            children: [
              /* @__PURE__ */ jsx(ShoppingCart, { className: "w-5 h-5 text-primary" }),
              count > 0 && /* @__PURE__ */ jsx("span", { className: "absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center", children: count })
            ]
          }
        ),
        /* @__PURE__ */ jsx(
          "button",
          {
            className: "lg:hidden p-2 rounded-md hover:bg-secondary",
            onClick: () => setOpen(!open),
            "aria-label": "Menu",
            children: open ? /* @__PURE__ */ jsx(X, { className: "w-5 h-5" }) : /* @__PURE__ */ jsx(Menu, { className: "w-5 h-5" })
          }
        )
      ] })
    ] }),
    open && /* @__PURE__ */ jsxs("nav", { className: "lg:hidden pb-3 flex flex-col gap-1 border-t border-border pt-3", children: [
      navItems.map((n) => /* @__PURE__ */ jsx(
        Link,
        {
          to: n.to,
          onClick: () => setOpen(false),
          activeProps: { className: "text-primary bg-secondary" },
          className: "px-3 py-2 rounded-md text-sm font-semibold hover:bg-secondary",
          children: n.label
        },
        n.to
      )),
      /* @__PURE__ */ jsxs("a", { href: `tel:${COMPANY.phoneIntl}`, className: "btn-call mt-2 text-sm", children: [
        /* @__PURE__ */ jsx(Phone, { className: "w-4 h-4" }),
        " Gọi ",
        COMPANY.phone
      ] })
    ] })
  ] }) });
}
const napHoGa = "/assets/nap-ho-ga-u6AR8qvN.jpg";
const cuaThamHop = "/assets/cua-tham-hop-wiUIWCJc.jpg";
const napThamTran = "/assets/nap-tham-tran-CS_3PLRM.jpg";
const lanCanInox = "/assets/lan-can-inox-Dw8rupB2.jpg";
const bonRuaInox = "/assets/bon-rua-inox-B8crDIbk.jpg";
const banInox = "/assets/ban-inox-C3ubQOUE.jpg";
const tuInox = "/assets/tu-inox-DemFZ4bA.jpg";
const ongKhoiInox = "/assets/ong-khoi-inox-CKmct6X4.jpg";
const cuaInox = "/assets/cua-inox-BrwbOPbx.jpg";
const keInox = "/assets/ke-inox-QE3mDRiy.jpg";
const giaCongInox = "/assets/gia-cong-inox-DSZrOheF.jpg";
const products = [
  {
    slug: "nap-ho-ga-inox-304",
    name: "Nắp hố ga inox 304",
    shortName: "Nắp hố ga inox 304",
    category: "Nắp hố ga",
    image: napHoGa,
    sizes: ["400x400mm", "500x500mm", "600x600mm", "700x700mm", "800x800mm", "900x900mm", "1000x1000mm"],
    loadCapacity: ["Chịu tải 500kg", "Chịu tải 1000kg"],
    material: "Inox 304 dày 1.2 – 2.0mm",
    features: [
      "Inox 304 chống gỉ tuyệt đối",
      "Có gioăng cao su kín khít, chống mùi",
      "Full viền thẩm mỹ, lắp âm sàn",
      "Chịu tải cao 500kg – 1000kg",
      "Thoát nước tốt, dễ vệ sinh",
      "Gia công theo yêu cầu mọi kích thước"
    ],
    description: "Nắp hố ga inox 304 An Hưng là sản phẩm chủ lực được sử dụng rộng rãi trong công trình dân dụng, thương mại, nhà máy. Sản phẩm được gia công từ inox 304 nguyên tấm, có gioăng cao su kín khít chống mùi, chịu tải lên tới 1000kg, lắp âm sàn thẩm mỹ.",
    seoTitle: "Nắp Hố Ga Inox 304 – Báo Giá Tận Xưởng | Inox An Hưng",
    seoDescription: "Nắp hố ga inox 304 An Hưng – chịu tải 500kg/1000kg, gioăng cao su kín khít, lắp âm sàn. Gia công mọi kích thước theo yêu cầu. Báo giá nhanh: 0976 036 631."
  },
  {
    slug: "cua-tham-hop-ky-thuat",
    name: "Cửa thăm hộp kỹ thuật inox",
    shortName: "Cửa thăm hộp kỹ thuật",
    category: "Cửa thăm",
    image: cuaThamHop,
    sizes: ["150x150mm", "200x200mm", "250x250mm", "300x300mm"],
    material: "Inox 304 dày 1.0 – 1.2mm",
    features: [
      "Inox 304 bền đẹp, không gỉ",
      "Thẩm mỹ cao, viền mỏng",
      "Dễ bảo trì hộp kỹ thuật",
      "Khóa nam châm hoặc khóa chìm",
      "Gia công theo kích thước yêu cầu"
    ],
    description: "Cửa thăm hộp kỹ thuật inox 304 dùng để che hộp kỹ thuật âm tường, thuận tiện bảo trì đường ống, điện nước. Thiết kế phẳng, viền mỏng, lắp ghép kín khít với tường gạch hoặc tường thạch cao.",
    seoTitle: "Cửa Thăm Hộp Kỹ Thuật Inox 304 | Inox An Hưng",
    seoDescription: "Cửa thăm hộp kỹ thuật inox 304 nhiều kích thước 150–300mm, thẩm mỹ cao, dễ bảo trì. Gia công theo yêu cầu tại Thanh Hóa. Hotline 0976 036 631."
  },
  {
    slug: "cua-tham-tran-nap-tham-tran",
    name: "Cửa thăm trần / Nắp thăm trần inox",
    shortName: "Cửa thăm trần / Nắp thăm trần",
    category: "Cửa thăm trần",
    image: napThamTran,
    sizes: ["600x600mm", "700x700mm", "800x800mm", "900x900mm", "1000x1000mm"],
    material: "Inox 304 dày 1.0 – 1.5mm",
    features: [
      "Dễ tháo lắp, bảo trì trần kỹ thuật",
      "Độ bền cao, không han gỉ",
      "Bản lề chắc chắn, có chốt an toàn",
      "Gia công theo kích thước yêu cầu",
      "Phù hợp trần thạch cao và trần bê tông"
    ],
    description: "Nắp thăm trần / cửa thăm trần inox 304 An Hưng được sử dụng cho hệ thống trần kỹ thuật trong tòa nhà, khách sạn, trung tâm thương mại. Sản phẩm giúp truy cập hệ thống điện, ống gió, PCCC âm trần một cách nhanh chóng và thẩm mỹ.",
    seoTitle: "Cửa Thăm Trần – Nắp Thăm Trần Inox 304 | Inox An Hưng",
    seoDescription: "Cửa thăm trần / nắp thăm trần inox 304 kích thước 600–1000mm, dễ tháo lắp, bền đẹp. Gia công theo yêu cầu. Liên hệ 0976 036 631."
  },
  {
    slug: "lan-can-cau-thang-inox-304",
    name: "Lan can – cầu thang inox 304",
    shortName: "Lan can – cầu thang inox",
    category: "Lan can – Cầu thang",
    image: lanCanInox,
    sizes: ["Trụ Ø32 – Ø50mm", "Tay vịn Ø42 – Ø60mm", "Theo bản vẽ"],
    material: "Inox 304 trụ đặc / ống dày 1.0 – 1.5mm",
    features: [
      "Inox 304 sáng bóng, không gỉ",
      "Kết hợp kính cường lực 10 – 12mm",
      "Hàn TIG mịn, mối hàn không gợn",
      "Đa dạng mẫu trụ vuông, trụ tròn",
      "Thi công lan can ban công, cầu thang, hành lang",
      "Thiết kế theo bản vẽ công trình"
    ],
    description: "Lan can, cầu thang inox 304 kết hợp kính cường lực của Inox An Hưng phù hợp cho nhà phố, biệt thự, văn phòng, khách sạn. Sản phẩm được hàn TIG mịn, đánh bóng gương, đảm bảo độ bền và thẩm mỹ tối đa.",
    seoTitle: "Lan Can Cầu Thang Inox 304 Kính Cường Lực | Inox An Hưng",
    seoDescription: "Thi công lan can cầu thang inox 304 kết hợp kính cường lực, mẫu mã đa dạng. Báo giá theo bản vẽ. Hotline 0976 036 631 – Inox An Hưng Thanh Hóa."
  },
  {
    slug: "bon-rua-inox-304-cong-nghiep",
    name: "Bồn rửa – chậu rửa inox 304 công nghiệp",
    shortName: "Bồn rửa inox công nghiệp",
    category: "Bồn rửa inox",
    image: bonRuaInox,
    sizes: ["1 hộc", "2 hộc", "3 hộc", "Theo yêu cầu"],
    material: "Inox 304 dày 1.0 – 1.2mm",
    features: [
      "Inox 304 dày dặn, chống ăn mòn",
      "Bo góc R10 dễ vệ sinh",
      "Đường ống thoát Ø42 – Ø60",
      "Phù hợp bếp công nghiệp, nhà hàng, trường học",
      "Có thể tích hợp bàn chờ, kệ dưới",
      "Gia công theo kích thước yêu cầu"
    ],
    description: "Bồn rửa, chậu rửa inox 304 công nghiệp dùng trong bếp ăn nhà hàng, khách sạn, trường học, bếp công nghiệp. Gia công 1 – 2 – 3 hộc, bo góc R10, dễ vệ sinh, đảm bảo vệ sinh an toàn thực phẩm.",
    seoTitle: "Bồn Rửa Chậu Rửa Inox 304 Công Nghiệp | Inox An Hưng",
    seoDescription: "Bồn rửa inox 304 công nghiệp 1-2-3 hộc cho bếp nhà hàng, trường học. Bo góc R10, gia công theo yêu cầu. Liên hệ 0976 036 631."
  },
  {
    slug: "ban-inox-304-cong-nghiep",
    name: "Bàn inox 304 công nghiệp",
    shortName: "Bàn inox công nghiệp",
    category: "Bàn inox",
    image: banInox,
    sizes: ["1000x600mm", "1200x600mm", "1500x700mm", "1800x800mm", "2000x800mm"],
    material: "Inox 304 mặt dày 1.0mm, khung 1.2mm",
    features: [
      "Mặt bàn inox 304 nguyên tấm",
      "Khung chân inox chắc chắn",
      "Có gờ chống tràn phía sau",
      "Kệ dưới chứa đồ tiện lợi",
      "Chịu tải cao, không ọp ẹp",
      "Gia công theo kích thước yêu cầu"
    ],
    description: "Bàn inox 304 công nghiệp Inox An Hưng dùng trong bếp ăn, nhà hàng, xưởng sản xuất, phòng sạch. Mặt bàn inox 304 nguyên tấm dày dặn, khung chân chắc chắn, có gờ chống tràn và kệ dưới.",
    seoTitle: "Bàn Inox 304 Công Nghiệp – Bàn Bếp Nhà Hàng | Inox An Hưng",
    seoDescription: "Bàn inox 304 công nghiệp cho bếp nhà hàng, xưởng sản xuất. Đa dạng kích thước, gia công theo yêu cầu. Hotline 0976 036 631."
  },
  {
    slug: "tu-inox-304",
    name: "Tủ inox 304 – tủ đồ, tủ dụng cụ",
    shortName: "Tủ inox 304",
    category: "Tủ inox",
    image: tuInox,
    sizes: ["Tủ 2 cánh", "Tủ 4 cánh", "Tủ cá nhân Locker", "Theo yêu cầu"],
    material: "Inox 304 dày 0.8 – 1.0mm",
    features: [
      "Inox 304 bền đẹp, sáng bóng",
      "Bản lề chắc chắn, khóa an toàn",
      "Khay – kệ chia ngăn linh hoạt",
      "Phù hợp bếp, phòng sạch, kho dụng cụ",
      "Gia công kích thước, kiểu dáng theo yêu cầu"
    ],
    description: "Tủ inox 304 An Hưng gồm tủ đồ bếp, tủ dụng cụ, tủ cá nhân locker dùng trong nhà máy, bệnh viện, trường học, phòng gym. Thiết kế chắc chắn, vệ sinh dễ dàng, bền bỉ trong môi trường ẩm.",
    seoTitle: "Tủ Inox 304 – Tủ Đồ, Tủ Dụng Cụ, Locker | Inox An Hưng",
    seoDescription: "Tủ inox 304 đa năng – tủ bếp, tủ dụng cụ, tủ cá nhân locker. Gia công theo yêu cầu tại Thanh Hóa. Liên hệ 0976 036 631."
  },
  {
    slug: "ke-inox-304-nhieu-tang",
    name: "Kệ inox 304 nhiều tầng",
    shortName: "Kệ inox nhiều tầng",
    category: "Kệ inox",
    image: keInox,
    sizes: ["3 tầng", "4 tầng", "5 tầng", "Theo yêu cầu"],
    material: "Inox 304 ống Ø25 – Ø32",
    features: [
      "Kết cấu chắc chắn, tải trọng cao",
      "Tầng kệ tháo lắp linh hoạt",
      "Chống gỉ, dễ vệ sinh",
      "Phù hợp kho, bếp, siêu thị, phòng sạch",
      "Đa dạng kích thước theo yêu cầu"
    ],
    description: "Kệ inox 304 nhiều tầng dùng trong kho, bếp công nghiệp, siêu thị, phòng sạch, phòng thí nghiệm. Kết cấu chắc chắn, chịu tải cao, các tầng tháo lắp linh hoạt theo nhu cầu sử dụng.",
    seoTitle: "Kệ Inox 304 Nhiều Tầng – Kệ Kho, Bếp, Siêu Thị | Inox An Hưng",
    seoDescription: "Kệ inox 304 nhiều tầng – kệ kho, kệ bếp, kệ siêu thị chắc chắn, tải trọng cao. Gia công theo yêu cầu. Hotline 0976 036 631."
  },
  {
    slug: "cua-inox-304",
    name: "Cửa inox 304 – cửa kỹ thuật, cửa kho",
    shortName: "Cửa inox 304",
    category: "Cửa inox",
    image: cuaInox,
    sizes: ["Theo bản vẽ công trình"],
    material: "Inox 304 dày 1.0 – 1.5mm",
    features: [
      "Inox 304 bền đẹp, chống han gỉ",
      "Cửa 1 cánh, 2 cánh, cửa trượt",
      "Khóa an toàn, bản lề chịu lực",
      "Phù hợp kho lạnh, phòng sạch, kỹ thuật",
      "Gia công theo bản vẽ công trình"
    ],
    description: "Cửa inox 304 cho phòng kỹ thuật, kho lạnh, phòng sạch, nhà xưởng. Sản phẩm gia công theo bản vẽ với độ chính xác cao, bền bỉ trong môi trường ẩm và hóa chất nhẹ.",
    seoTitle: "Cửa Inox 304 – Cửa Kỹ Thuật, Kho Lạnh, Phòng Sạch | Inox An Hưng",
    seoDescription: "Gia công cửa inox 304 cho phòng kỹ thuật, kho lạnh, phòng sạch theo bản vẽ. Bền đẹp, chống gỉ. Hotline 0976 036 631."
  },
  {
    slug: "ong-khoi-ong-gio-inox-304",
    name: "Ống khói – ống gió inox 304",
    shortName: "Ống khói – ống gió inox",
    category: "Ống inox",
    image: ongKhoiInox,
    sizes: ["Ø100 – Ø600mm", "Theo bản vẽ"],
    material: "Inox 304 / 201 dày 0.5 – 1.0mm",
    features: [
      "Ống tròn, ống vuông, co, tê, giảm",
      "Chịu nhiệt cao, chống ăn mòn",
      "Mối hàn TIG kín khít",
      "Phù hợp bếp công nghiệp, nhà máy, lò hơi",
      "Gia công theo bản vẽ, lắp đặt trọn gói"
    ],
    description: "Ống khói – ống gió inox 304 phục vụ hệ thống hút khói bếp công nghiệp, thông gió nhà xưởng, lò hơi. Inox An Hưng gia công đầy đủ phụ kiện co, tê, giảm theo bản vẽ và thi công lắp đặt trọn gói.",
    seoTitle: "Ống Khói – Ống Gió Inox 304 Công Nghiệp | Inox An Hưng",
    seoDescription: "Gia công ống khói, ống gió inox 304 cho bếp công nghiệp, nhà xưởng, lò hơi. Đầy đủ phụ kiện, lắp đặt trọn gói. Liên hệ 0976 036 631."
  },
  {
    slug: "gia-cong-inox-theo-yeu-cau",
    name: "Gia công inox theo yêu cầu",
    shortName: "Gia công inox theo yêu cầu",
    category: "Gia công CNC",
    image: giaCongInox,
    sizes: ["Theo bản vẽ kỹ thuật"],
    material: "Inox 201 / 304 / 316 – mọi độ dày",
    features: [
      "Cắt CNC laser fiber chính xác ±0.1mm",
      "Chấn – đột – gập – hàn TIG/MIG",
      "Đánh bóng gương, xước hairline, xi mạ màu",
      "Nhận đơn lẻ và sản xuất hàng loạt",
      "Báo giá nhanh trong 2h theo bản vẽ",
      "Giao hàng toàn quốc"
    ],
    description: "Dịch vụ gia công inox theo yêu cầu của Inox An Hưng đáp ứng mọi sản phẩm theo bản vẽ – từ chi tiết đơn lẻ tới sản xuất hàng loạt. Xưởng đầu tư máy CNC laser fiber, máy chấn, máy đột, hàn TIG/MIG hiện đại đảm bảo độ chính xác và tiến độ.",
    seoTitle: "Gia Công Inox Theo Yêu Cầu – CNC Laser Tại Thanh Hóa | Inox An Hưng",
    seoDescription: "Gia công inox 201/304/316 theo yêu cầu: cắt CNC laser, chấn, hàn TIG. Báo giá nhanh theo bản vẽ. Inox An Hưng – 0976 036 631."
  }
];
const getProduct = (slug) => products.find((p) => p.slug === slug);
function Footer() {
  return /* @__PURE__ */ jsxs("footer", { className: "bg-primary text-primary-foreground mt-20", children: [
    /* @__PURE__ */ jsxs("div", { className: "container-page py-14 grid md:grid-cols-4 gap-10", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "font-black text-xl mb-3", children: "INOX AN HƯNG" }),
        /* @__PURE__ */ jsxs("p", { className: "text-sm opacity-90 leading-relaxed", children: [
          COMPANY.name,
          ". Chuyên sản xuất và gia công nắp hố ga inox, cửa thăm kỹ thuật và sản phẩm inox theo yêu cầu tại Thanh Hóa."
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h3", { className: "font-bold mb-3", children: "Sản phẩm" }),
        /* @__PURE__ */ jsx("ul", { className: "space-y-2 text-sm opacity-90", children: products.map((p) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/san-pham/$slug", params: { slug: p.slug }, className: "hover:underline", children: p.shortName }) }, p.slug)) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h3", { className: "font-bold mb-3", children: "Liên kết" }),
        /* @__PURE__ */ jsxs("ul", { className: "space-y-2 text-sm opacity-90", children: [
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/", className: "hover:underline", children: "Trang chủ" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/du-an", className: "hover:underline", children: "Dự án công trình" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/bao-gia", className: "hover:underline", children: "Yêu cầu báo giá" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/lien-he", className: "hover:underline", children: "Liên hệ" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h3", { className: "font-bold mb-3", children: "Liên hệ" }),
        /* @__PURE__ */ jsxs("ul", { className: "space-y-3 text-sm opacity-90", children: [
          /* @__PURE__ */ jsxs("li", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsx(MapPin, { className: "w-4 h-4 mt-0.5 shrink-0" }),
            /* @__PURE__ */ jsx("span", { children: COMPANY.address })
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsx(Phone, { className: "w-4 h-4 shrink-0" }),
            /* @__PURE__ */ jsx("a", { href: `tel:${COMPANY.phoneIntl}`, className: "hover:underline", children: COMPANY.phone })
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsx(Mail, { className: "w-4 h-4 shrink-0" }),
            /* @__PURE__ */ jsx("a", { href: `mailto:${COMPANY.email}`, className: "hover:underline break-all", children: COMPANY.email })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "border-t border-white/15 py-4 text-center text-xs opacity-80", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " ",
      COMPANY.name,
      ". Mọi quyền được bảo lưu."
    ] })
  ] });
}
function FloatingButtons() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { children: `
        @keyframes fb-ring {
          0% { transform: scale(1); opacity: 0.7; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes fb-shake {
          0%, 100% { transform: rotate(0deg); }
          10%, 30%, 50%, 70%, 90% { transform: rotate(-14deg); }
          20%, 40%, 60%, 80% { transform: rotate(14deg); }
        }
        @keyframes fb-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        .fb-btn { position: relative; }
        .fb-btn::before, .fb-btn::after {
          content: "";
          position: absolute; inset: 0;
          border-radius: 9999px;
          background: inherit;
          z-index: -1;
          animation: fb-ring 1.6s cubic-bezier(0.4,0,0.2,1) infinite;
        }
        .fb-btn::after { animation-delay: 0.8s; }
        .fb-icon-shake { animation: fb-shake 1.6s ease-in-out infinite; transform-origin: 50% 50%; }
        .fb-icon-bounce { animation: fb-bounce 1.6s ease-in-out infinite; }
        .fb-label {
          position: absolute; right: 100%; margin-right: 10px;
          top: 50%; transform: translateY(-50%);
          background: #1f2937; color: white;
          font-size: 12px; font-weight: 600;
          padding: 6px 10px; border-radius: 6px;
          white-space: nowrap; opacity: 0; pointer-events: none;
          transition: opacity .2s;
        }
        .fb-btn:hover .fb-label { opacity: 1; }
      ` }),
    /* @__PURE__ */ jsxs("div", { className: "fixed bottom-4 right-4 z-50 flex flex-col gap-4", children: [
      /* @__PURE__ */ jsxs(
        "a",
        {
          href: `tel:${COMPANY.phoneIntl}`,
          "aria-label": "Gọi điện",
          className: "fb-btn w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-white",
          style: { backgroundColor: "var(--call)" },
          children: [
            /* @__PURE__ */ jsx(Phone, { className: "w-6 h-6 fb-icon-shake" }),
            /* @__PURE__ */ jsxs("span", { className: "fb-label", children: [
              "Gọi ngay ",
              COMPANY.phone
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "a",
        {
          href: COMPANY.zaloUrl,
          target: "_blank",
          rel: "noopener",
          "aria-label": "Chat Zalo",
          className: "fb-btn w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-white font-black text-sm",
          style: { backgroundColor: "var(--zalo)" },
          children: [
            /* @__PURE__ */ jsx("span", { className: "fb-icon-bounce", children: "Zalo" }),
            /* @__PURE__ */ jsx("span", { className: "fb-label", children: "Chat Zalo tư vấn" })
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "a",
        {
          href: COMPANY.messengerUrl,
          target: "_blank",
          rel: "noopener",
          "aria-label": "Messenger",
          className: "fb-btn w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-white",
          style: { backgroundColor: "oklch(0.55 0.22 280)" },
          children: [
            /* @__PURE__ */ jsx(MessageCircle, { className: "w-6 h-6 fb-icon-bounce" }),
            /* @__PURE__ */ jsx("span", { className: "fb-label", children: "Nhắn Messenger" })
          ]
        }
      )
    ] })
  ] });
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-7xl font-bold text-primary", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 text-xl font-semibold", children: "Không tìm thấy trang" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Trang bạn truy cập không tồn tại hoặc đã được di chuyển." }),
    /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsx(Link, { to: "/", className: "btn-primary", children: "Về trang chủ" }) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-xl font-semibold", children: "Trang không tải được" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Vui lòng thử lại hoặc về trang chủ." }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "btn-primary",
          children: "Thử lại"
        }
      ),
      /* @__PURE__ */ jsx("a", { href: "/", className: "btn-outline", children: "Về trang chủ" })
    ] })
  ] }) });
}
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.name,
  alternateName: COMPANY.brand,
  url: "/",
  telephone: COMPANY.phoneIntl,
  email: COMPANY.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Lô 10 Khu Công Nghiệp Tây Bắc Ga",
    addressLocality: "Phường Đông Thọ, Thành phố Thanh Hóa",
    addressRegion: "Thanh Hóa",
    addressCountry: "VN"
  }
};
const Route$8 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#1e3a8a" },
      { title: "Inox An Hưng – Sản xuất nắp hố ga inox 304, cửa thăm kỹ thuật" },
      {
        name: "description",
        content: "Inox An Hưng – Sản xuất & gia công nắp hố ga inox 304, cửa thăm hộp kỹ thuật, cửa thăm trần tại Thanh Hóa. Báo giá tận xưởng, hotline 0976 036 631."
      },
      { name: "author", content: COMPANY.name },
      { name: "robots", content: "index, follow" },
      { property: "og:site_name", content: "Inox An Hưng" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "Inox An Hưng – Sản xuất nắp hố ga inox 304" },
      { property: "og:description", content: "Sản xuất & gia công inox 304 theo yêu cầu tại Thanh Hóa." },
      { name: "twitter:card", content: "summary_large_image" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800;900&display=swap"
      }
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(orgJsonLd) }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "vi", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$8.useRouteContext();
  return /* @__PURE__ */ jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsx(CartProvider, { children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col min-h-screen", children: [
    /* @__PURE__ */ jsx(Header, {}),
    /* @__PURE__ */ jsx("main", { className: "flex-1", children: /* @__PURE__ */ jsx(Outlet, {}) }),
    /* @__PURE__ */ jsx(Footer, {}),
    /* @__PURE__ */ jsx(FloatingButtons, {})
  ] }) }) });
}
const BASE_URL = "";
const Route$7 = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/san-pham", changefreq: "weekly", priority: "0.9" },
          { path: "/du-an", changefreq: "monthly", priority: "0.7" },
          { path: "/bao-gia", changefreq: "monthly", priority: "0.8" },
          { path: "/lien-he", changefreq: "monthly", priority: "0.7" },
          ...products.map((p) => ({ path: `/san-pham/${p.slug}`, changefreq: "monthly", priority: "0.8" }))
        ];
        const urls = entries.map(
          (e) => `  <url>
    <loc>${BASE_URL}${e.path}</loc>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
        );
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`;
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" }
        });
      }
    }
  }
});
const $$splitComponentImporter$6 = () => import("./lien-he-Dd5hD9hw.js");
const Route$6 = createFileRoute("/lien-he")({
  head: () => ({
    meta: [{
      title: "Liên hệ Inox An Hưng – Thanh Hóa"
    }, {
      name: "description",
      content: "Liên hệ Inox An Hưng tại KCN Tây Bắc Ga, Thanh Hóa. Hotline 0976 036 631. Email nguyendunghuyen100690@gmail.com."
    }, {
      property: "og:title",
      content: "Liên hệ | Inox An Hưng"
    }, {
      property: "og:description",
      content: "Địa chỉ, hotline, email và bản đồ Inox An Hưng."
    }, {
      property: "og:url",
      content: "/lien-he"
    }],
    links: [{
      rel: "canonical",
      href: "/lien-he"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./gio-hang-CkUx28c-.js");
const Route$5 = createFileRoute("/gio-hang")({
  head: () => ({
    meta: [{
      title: "Giỏ hàng – Gửi đơn đặt hàng | Inox An Hưng"
    }, {
      name: "description",
      content: "Giỏ hàng của bạn tại Inox An Hưng. Gửi đơn đặt hàng nhanh tới email công ty."
    }, {
      name: "robots",
      content: "noindex, follow"
    }, {
      property: "og:title",
      content: "Giỏ hàng | Inox An Hưng"
    }, {
      property: "og:description",
      content: "Đặt hàng và gửi yêu cầu báo giá nhanh."
    }, {
      property: "og:url",
      content: "/gio-hang"
    }],
    links: [{
      rel: "canonical",
      href: "/gio-hang"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const project1 = "/assets/project-1-Ctj_z7Fp.jpg";
const $$splitComponentImporter$4 = () => import("./du-an-BCigEnPE.js");
const Route$4 = createFileRoute("/du-an")({
  head: () => ({
    meta: [{
      title: "Dự án công trình – Inox An Hưng đã thi công"
    }, {
      name: "description",
      content: "Hình ảnh các công trình thực tế đã lắp đặt nắp hố ga inox, cửa thăm kỹ thuật của Inox An Hưng tại Thanh Hóa và toàn quốc."
    }, {
      property: "og:title",
      content: "Dự án công trình | Inox An Hưng"
    }, {
      property: "og:description",
      content: "Công trình thực tế Inox An Hưng đã thi công."
    }, {
      property: "og:url",
      content: "/du-an"
    }, {
      property: "og:image",
      content: project1
    }],
    links: [{
      rel: "canonical",
      href: "/du-an"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./bao-gia-CBAOOFOJ.js");
const Route$3 = createFileRoute("/bao-gia")({
  head: () => ({
    meta: [{
      title: "Yêu cầu báo giá inox 304 – Inox An Hưng"
    }, {
      name: "description",
      content: "Gửi yêu cầu báo giá nắp hố ga inox, cửa thăm kỹ thuật, cửa thăm trần inox 304 tại Inox An Hưng. Báo giá nhanh trong 30 phút."
    }, {
      property: "og:title",
      content: "Yêu cầu báo giá | Inox An Hưng"
    }, {
      property: "og:description",
      content: "Báo giá nhanh sản phẩm inox 304 theo yêu cầu."
    }, {
      property: "og:url",
      content: "/bao-gia"
    }],
    links: [{
      rel: "canonical",
      href: "/bao-gia"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./index-CS5kPit7.js");
const Route$2 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "Inox An Hưng – Sản xuất nắp hố ga inox 304, cửa thăm kỹ thuật tại Thanh Hóa"
    }, {
      name: "description",
      content: "Inox An Hưng chuyên sản xuất nắp hố ga inox 304, cửa thăm hộp kỹ thuật, cửa thăm trần, nắp thăm trần và gia công inox theo yêu cầu. Báo giá tận xưởng – Hotline 0976 036 631."
    }, {
      property: "og:title",
      content: "Inox An Hưng – Sản xuất nắp hố ga inox 304"
    }, {
      property: "og:description",
      content: "Gia công inox 304 theo yêu cầu tại Thanh Hóa. Chịu tải 500–1000kg, gioăng kín khít."
    }, {
      property: "og:url",
      content: "/"
    }],
    links: [{
      rel: "canonical",
      href: "/"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./san-pham.index-dv1S0bhN.js");
const Route$1 = createFileRoute("/san-pham/")({
  head: () => ({
    meta: [{
      title: "Sản phẩm inox 304 – Nắp hố ga, cửa thăm | Inox An Hưng"
    }, {
      name: "description",
      content: "Danh mục sản phẩm inox 304 của Inox An Hưng: nắp hố ga inox, cửa thăm hộp kỹ thuật, cửa thăm trần. Gia công theo yêu cầu."
    }, {
      property: "og:title",
      content: "Sản phẩm inox 304 | Inox An Hưng"
    }, {
      property: "og:description",
      content: "Nắp hố ga, cửa thăm kỹ thuật, cửa thăm trần inox 304 – gia công theo yêu cầu."
    }, {
      property: "og:url",
      content: "/san-pham"
    }],
    links: [{
      rel: "canonical",
      href: "/san-pham"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./san-pham._slug-B7F8_b2C.js");
const $$splitErrorComponentImporter = () => import("./san-pham._slug-BZDttaJJ.js");
const $$splitNotFoundComponentImporter = () => import("./san-pham._slug-BZ0K1XVq.js");
const Route = createFileRoute("/san-pham/$slug")({
  loader: ({
    params
  }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return {
      product
    };
  },
  head: ({
    loaderData
  }) => {
    const p = loaderData?.product;
    if (!p) return {
      meta: [{
        title: "Sản phẩm | Inox An Hưng"
      }]
    };
    return {
      meta: [{
        title: p.seoTitle
      }, {
        name: "description",
        content: p.seoDescription
      }, {
        property: "og:title",
        content: p.seoTitle
      }, {
        property: "og:description",
        content: p.seoDescription
      }, {
        property: "og:type",
        content: "product"
      }, {
        property: "og:image",
        content: p.image
      }, {
        property: "og:url",
        content: `/san-pham/${p.slug}`
      }],
      links: [{
        rel: "canonical",
        href: `/san-pham/${p.slug}`
      }],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.name,
          image: p.image,
          description: p.seoDescription,
          brand: {
            "@type": "Brand",
            name: "Inox An Hưng"
          },
          category: p.category
        })
      }]
    };
  },
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
  errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const SitemapDotxmlRoute = Route$7.update({
  id: "/sitemap.xml",
  path: "/sitemap.xml",
  getParentRoute: () => Route$8
});
const LienHeRoute = Route$6.update({
  id: "/lien-he",
  path: "/lien-he",
  getParentRoute: () => Route$8
});
const GioHangRoute = Route$5.update({
  id: "/gio-hang",
  path: "/gio-hang",
  getParentRoute: () => Route$8
});
const DuAnRoute = Route$4.update({
  id: "/du-an",
  path: "/du-an",
  getParentRoute: () => Route$8
});
const BaoGiaRoute = Route$3.update({
  id: "/bao-gia",
  path: "/bao-gia",
  getParentRoute: () => Route$8
});
const IndexRoute = Route$2.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$8
});
const SanPhamIndexRoute = Route$1.update({
  id: "/san-pham/",
  path: "/san-pham/",
  getParentRoute: () => Route$8
});
const SanPhamSlugRoute = Route.update({
  id: "/san-pham/$slug",
  path: "/san-pham/$slug",
  getParentRoute: () => Route$8
});
const rootRouteChildren = {
  IndexRoute,
  BaoGiaRoute,
  DuAnRoute,
  GioHangRoute,
  LienHeRoute,
  SitemapDotxmlRoute,
  SanPhamSlugRoute,
  SanPhamIndexRoute
};
const routeTree = Route$8._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  COMPANY as C,
  Route as R,
  products as a,
  project1 as p,
  router as r,
  useCart as u
};
