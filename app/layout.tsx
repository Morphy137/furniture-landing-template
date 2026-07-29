import type { Metadata, Viewport } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import { MotionProvider } from "@/components/motion-provider";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Forma Studio | Landing Page Template",
    template: "%s | Forma Studio",
  },
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  keywords: ["landing page", "portfolio template", "interior design", "Next.js template"],
  openGraph: {
    type: "website",
    locale: "es",
    siteName: "Forma Studio",
    title: "Forma Studio | Landing Page Template",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Forma Studio | Landing Page Template",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f2f1ed",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${display.variable} ${body.variable}`}>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
