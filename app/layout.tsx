import type { Metadata } from "next";
import { Merriweather, Source_Sans_3 } from "next/font/google";
import { Suspense } from "react";
import BishopricBar from "@/components/BishopricBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const bodyFont = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
});

const headingFont = Merriweather({
  variable: "--font-heading-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sacrament-meetings-three-xi.vercel.app"),
  title: {
    default: "Sacrament Meeting Planner",
    template: "%s | Sacrament Meeting Planner",
  },
  description: "Plan, view and print sacrament meeting programs for the Riverside Ward.",
  openGraph: {
    siteName: "Sacrament Meeting Planner",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${headingFont.variable} h-full`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <Suspense fallback={<div className="h-[2.3125rem] border-b border-line bg-accent print:hidden" />}>
          <BishopricBar />
        </Suspense>
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
