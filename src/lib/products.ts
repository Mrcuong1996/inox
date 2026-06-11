import napHoGa from "@/assets/nap-ho-ga.jpg";
import cuaThamHop from "@/assets/cua-tham-hop.jpg";
import napThamTran from "@/assets/nap-tham-tran.jpg";
import lanCanInox from "@/assets/lan-can-inox.jpg";
import bonRuaInox from "@/assets/bon-rua-inox.jpg";
import banInox from "@/assets/ban-inox.jpg";
import tuInox from "@/assets/tu-inox.jpg";
import ongKhoiInox from "@/assets/ong-khoi-inox.jpg";
import cuaInox from "@/assets/cua-inox.jpg";
import keInox from "@/assets/ke-inox.jpg";
import giaCongInox from "@/assets/gia-cong-inox.jpg";

export interface Product {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  image: string;
  sizes: string[];
  loadCapacity?: string[];
  material: string;
  features: string[];
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const products: Product[] = [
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
      "Gia công theo yêu cầu mọi kích thước",
    ],
    description:
      "Nắp hố ga inox 304 An Hưng là sản phẩm chủ lực được sử dụng rộng rãi trong công trình dân dụng, thương mại, nhà máy. Sản phẩm được gia công từ inox 304 nguyên tấm, có gioăng cao su kín khít chống mùi, chịu tải lên tới 1000kg, lắp âm sàn thẩm mỹ.",
    seoTitle: "Nắp Hố Ga Inox 304 – Báo Giá Tận Xưởng | Inox An Hưng",
    seoDescription:
      "Nắp hố ga inox 304 An Hưng – chịu tải 500kg/1000kg, gioăng cao su kín khít, lắp âm sàn. Gia công mọi kích thước theo yêu cầu. Báo giá nhanh: 0976 036 631.",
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
      "Gia công theo kích thước yêu cầu",
    ],
    description:
      "Cửa thăm hộp kỹ thuật inox 304 dùng để che hộp kỹ thuật âm tường, thuận tiện bảo trì đường ống, điện nước. Thiết kế phẳng, viền mỏng, lắp ghép kín khít với tường gạch hoặc tường thạch cao.",
    seoTitle: "Cửa Thăm Hộp Kỹ Thuật Inox 304 | Inox An Hưng",
    seoDescription:
      "Cửa thăm hộp kỹ thuật inox 304 nhiều kích thước 150–300mm, thẩm mỹ cao, dễ bảo trì. Gia công theo yêu cầu tại Thanh Hóa. Hotline 0976 036 631.",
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
      "Phù hợp trần thạch cao và trần bê tông",
    ],
    description:
      "Nắp thăm trần / cửa thăm trần inox 304 An Hưng được sử dụng cho hệ thống trần kỹ thuật trong tòa nhà, khách sạn, trung tâm thương mại. Sản phẩm giúp truy cập hệ thống điện, ống gió, PCCC âm trần một cách nhanh chóng và thẩm mỹ.",
    seoTitle: "Cửa Thăm Trần – Nắp Thăm Trần Inox 304 | Inox An Hưng",
    seoDescription:
      "Cửa thăm trần / nắp thăm trần inox 304 kích thước 600–1000mm, dễ tháo lắp, bền đẹp. Gia công theo yêu cầu. Liên hệ 0976 036 631.",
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
      "Thiết kế theo bản vẽ công trình",
    ],
    description:
      "Lan can, cầu thang inox 304 kết hợp kính cường lực của Inox An Hưng phù hợp cho nhà phố, biệt thự, văn phòng, khách sạn. Sản phẩm được hàn TIG mịn, đánh bóng gương, đảm bảo độ bền và thẩm mỹ tối đa.",
    seoTitle: "Lan Can Cầu Thang Inox 304 Kính Cường Lực | Inox An Hưng",
    seoDescription:
      "Thi công lan can cầu thang inox 304 kết hợp kính cường lực, mẫu mã đa dạng. Báo giá theo bản vẽ. Hotline 0976 036 631 – Inox An Hưng Thanh Hóa.",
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
      "Gia công theo kích thước yêu cầu",
    ],
    description:
      "Bồn rửa, chậu rửa inox 304 công nghiệp dùng trong bếp ăn nhà hàng, khách sạn, trường học, bếp công nghiệp. Gia công 1 – 2 – 3 hộc, bo góc R10, dễ vệ sinh, đảm bảo vệ sinh an toàn thực phẩm.",
    seoTitle: "Bồn Rửa Chậu Rửa Inox 304 Công Nghiệp | Inox An Hưng",
    seoDescription:
      "Bồn rửa inox 304 công nghiệp 1-2-3 hộc cho bếp nhà hàng, trường học. Bo góc R10, gia công theo yêu cầu. Liên hệ 0976 036 631.",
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
      "Gia công theo kích thước yêu cầu",
    ],
    description:
      "Bàn inox 304 công nghiệp Inox An Hưng dùng trong bếp ăn, nhà hàng, xưởng sản xuất, phòng sạch. Mặt bàn inox 304 nguyên tấm dày dặn, khung chân chắc chắn, có gờ chống tràn và kệ dưới.",
    seoTitle: "Bàn Inox 304 Công Nghiệp – Bàn Bếp Nhà Hàng | Inox An Hưng",
    seoDescription:
      "Bàn inox 304 công nghiệp cho bếp nhà hàng, xưởng sản xuất. Đa dạng kích thước, gia công theo yêu cầu. Hotline 0976 036 631.",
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
      "Gia công kích thước, kiểu dáng theo yêu cầu",
    ],
    description:
      "Tủ inox 304 An Hưng gồm tủ đồ bếp, tủ dụng cụ, tủ cá nhân locker dùng trong nhà máy, bệnh viện, trường học, phòng gym. Thiết kế chắc chắn, vệ sinh dễ dàng, bền bỉ trong môi trường ẩm.",
    seoTitle: "Tủ Inox 304 – Tủ Đồ, Tủ Dụng Cụ, Locker | Inox An Hưng",
    seoDescription:
      "Tủ inox 304 đa năng – tủ bếp, tủ dụng cụ, tủ cá nhân locker. Gia công theo yêu cầu tại Thanh Hóa. Liên hệ 0976 036 631.",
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
      "Đa dạng kích thước theo yêu cầu",
    ],
    description:
      "Kệ inox 304 nhiều tầng dùng trong kho, bếp công nghiệp, siêu thị, phòng sạch, phòng thí nghiệm. Kết cấu chắc chắn, chịu tải cao, các tầng tháo lắp linh hoạt theo nhu cầu sử dụng.",
    seoTitle: "Kệ Inox 304 Nhiều Tầng – Kệ Kho, Bếp, Siêu Thị | Inox An Hưng",
    seoDescription:
      "Kệ inox 304 nhiều tầng – kệ kho, kệ bếp, kệ siêu thị chắc chắn, tải trọng cao. Gia công theo yêu cầu. Hotline 0976 036 631.",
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
      "Gia công theo bản vẽ công trình",
    ],
    description:
      "Cửa inox 304 cho phòng kỹ thuật, kho lạnh, phòng sạch, nhà xưởng. Sản phẩm gia công theo bản vẽ với độ chính xác cao, bền bỉ trong môi trường ẩm và hóa chất nhẹ.",
    seoTitle: "Cửa Inox 304 – Cửa Kỹ Thuật, Kho Lạnh, Phòng Sạch | Inox An Hưng",
    seoDescription:
      "Gia công cửa inox 304 cho phòng kỹ thuật, kho lạnh, phòng sạch theo bản vẽ. Bền đẹp, chống gỉ. Hotline 0976 036 631.",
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
      "Gia công theo bản vẽ, lắp đặt trọn gói",
    ],
    description:
      "Ống khói – ống gió inox 304 phục vụ hệ thống hút khói bếp công nghiệp, thông gió nhà xưởng, lò hơi. Inox An Hưng gia công đầy đủ phụ kiện co, tê, giảm theo bản vẽ và thi công lắp đặt trọn gói.",
    seoTitle: "Ống Khói – Ống Gió Inox 304 Công Nghiệp | Inox An Hưng",
    seoDescription:
      "Gia công ống khói, ống gió inox 304 cho bếp công nghiệp, nhà xưởng, lò hơi. Đầy đủ phụ kiện, lắp đặt trọn gói. Liên hệ 0976 036 631.",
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
      "Giao hàng toàn quốc",
    ],
    description:
      "Dịch vụ gia công inox theo yêu cầu của Inox An Hưng đáp ứng mọi sản phẩm theo bản vẽ – từ chi tiết đơn lẻ tới sản xuất hàng loạt. Xưởng đầu tư máy CNC laser fiber, máy chấn, máy đột, hàn TIG/MIG hiện đại đảm bảo độ chính xác và tiến độ.",
    seoTitle: "Gia Công Inox Theo Yêu Cầu – CNC Laser Tại Thanh Hóa | Inox An Hưng",
    seoDescription:
      "Gia công inox 201/304/316 theo yêu cầu: cắt CNC laser, chấn, hàn TIG. Báo giá nhanh theo bản vẽ. Inox An Hưng – 0976 036 631.",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
