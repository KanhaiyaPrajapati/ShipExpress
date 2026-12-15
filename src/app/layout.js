import { Inter, Poppins } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import homeData from "@/data/home.json";
import siteData from "@/data/site.json";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://www.shipxpress.ca"),
  title: homeData.seo.title,
  description: homeData.seo.description,
  keywords: [
    "ShipXpress",
    "Domestic Courier Services",
    "International Courier Services",
    "Canada Courier",
    "Ship Worldwide",
    "Express Delivery",
    "Shipping to India",
    "Shipping to Dubai",
    "Shipping to UK",
    "Shipping to Nepal",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: homeData.seo.title,
    description: homeData.seo.description,
    url: "https://www.shipxpress.ca",
    siteName: siteData.brand.name,
    locale: "en_CA",
    type: "website",
    images: [
      {
        url: siteData.brand.logos.darkBg,
        width: 704,
        height: 288,
        alt: `${siteData.brand.name} — ${siteData.brand.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeData.seo.title,
    description: homeData.seo.description,
    images: [siteData.brand.logos.darkBg],
  },
  icons: {
    icon: siteData.brand.logos.transparent,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} antialiased`}>
      <body className="flex min-h-screen flex-col bg-white text-[#1E293B]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
