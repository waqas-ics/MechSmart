import { Inter, Manrope } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import RouteTransition from "@/components/motion/RouteTransition";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://www.mechsmarteng.com"),
  title: {
    default: "MechSmart Engineering",
    template: "%s | MechSmart Engineering",
  },
  description:
    "EPC & turnkey process plants for food, dairy, chemical & plasticizer industries. Design, fabrication, installation & commissioning. Get a quote.",
  openGraph: {
    siteName: "MechSmart Engineering",
    type: "website",
    locale: "en_US",
    title: "MechSmart Engineering — Turnkey Industrial Plants",
    description:
      "EPC & turnkey process plants for food, dairy, chemical & plasticizer industries. Design, fabrication, installation & commissioning.",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main id="main-content" className="flex flex-1 flex-col">
          <RouteTransition>{children}</RouteTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
