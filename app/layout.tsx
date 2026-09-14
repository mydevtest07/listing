import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Footer from "@/src/components/layout/Footer";
import Header from "@/src/components/layout/Header";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Iinfind",
  description: "Discover and book trusted local businesses.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${outfit.className} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans">
        <Header />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
