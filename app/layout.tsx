import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CatalogProvider } from "@/context/CatalogContext";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CatalogX — Dynamic Product Catalog",
  description:
    "Explore our curated selection of premium cars, bikes, phones, and computers.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 min-h-screen`}>
        <CatalogProvider>
          <Navbar />
          <main>{children}</main>
          <footer className="mt-20 bg-gray-900 text-gray-400 text-sm text-center py-8">
            <p>
              © {new Date().getFullYear()}{" "}
              <span className="text-white font-semibold">CatalogX</span>. Built
              with Next.js &amp; Tailwind CSS.
            </p>
          </footer>
        </CatalogProvider>
      </body>
    </html>
  );
}
