import type { Metadata } from "next";
import { CartProvider } from "@/components/CartProvider";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = { title: "MiniStore", description: "Small e-commerce demo store" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          <main className="container">{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}
