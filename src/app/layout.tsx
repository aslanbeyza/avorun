import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://avorun.example"),
  title: {
    default: "Avorun — Web3 infrastructure for developers",
    template: "%s · Avorun",
  },
  description:
    "Reliable RPC nodes, archive & trace access and Web3 data APIs for Ethereum, Base, Arbitrum, Optimism, Polygon and BNB Chain.",
  keywords: ["RPC", "Web3", "Blockchain API", "Ethereum RPC", "Archive node", "Web3 Data API"],
  openGraph: {
    title: "Avorun — Web3 infrastructure for developers",
    description: "RPC nodes, archive & trace and Web3 data APIs behind one dashboard.",
    type: "website",
    siteName: "Avorun",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="min-h-dvh antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
