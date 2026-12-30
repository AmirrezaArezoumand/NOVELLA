import type { Metadata } from "next";
import "@fontsource-variable/vazirmatn";
import "@fontsource-variable/inter";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { TabBar } from "@/components/tab-bar";
import { ThemeProvider } from "@/components/theme";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "NOVELLA | زیورآلات و اکسسوری", template: "%s | NOVELLA" },
  description: "زیورآلات و اکسسوری مدرن و مقرون‌به‌صرفه. Elegance in Every Detail.",
  // The catalogue is demo data, so previews must not be indexed.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <a
            href="#main"
            className="btn sr-only focus:not-sr-only focus:fixed focus:z-50 focus:m-2"
          >
            پرش به محتوا
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <TabBar />
        </ThemeProvider>
      </body>
    </html>
  );
}
