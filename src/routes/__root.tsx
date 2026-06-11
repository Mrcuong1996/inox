import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";
import { CartProvider } from "@/lib/cart";
import { COMPANY } from "@/lib/company";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-primary">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Không tìm thấy trang</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Trang bạn truy cập không tồn tại hoặc đã được di chuyển.
        </p>
        <div className="mt-6">
          <Link to="/" className="btn-primary">Về trang chủ</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">Trang không tải được</h1>
        <p className="mt-2 text-sm text-muted-foreground">Vui lòng thử lại hoặc về trang chủ.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="btn-primary"
          >
            Thử lại
          </button>
          <a href="/" className="btn-outline">Về trang chủ</a>
        </div>
      </div>
    </div>
  );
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
    addressCountry: "VN",
  },
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#1e3a8a" },
      { title: "Inox An Hưng – Sản xuất nắp hố ga inox 304, cửa thăm kỹ thuật" },
      {
        name: "description",
        content:
          "Inox An Hưng – Sản xuất & gia công nắp hố ga inox 304, cửa thăm hộp kỹ thuật, cửa thăm trần tại Thanh Hóa. Báo giá tận xưởng, hotline 0976 036 631.",
      },
      { name: "author", content: COMPANY.name },
      { name: "robots", content: "index, follow" },
      { property: "og:site_name", content: "Inox An Hưng" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "Inox An Hưng – Sản xuất nắp hố ga inox 304" },
      { property: "og:description", content: "Sản xuất & gia công inox 304 theo yêu cầu tại Thanh Hóa." },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800;900&display=swap",
      },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(orgJsonLd) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1"><Outlet /></main>
          <Footer />
          <FloatingButtons />
        </div>
      </CartProvider>
    </QueryClientProvider>
  );
}
