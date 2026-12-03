"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export default function Header() {
  const { count, ready } = useCart();
  return (
    <header className="header">
      <Link href="/products" className="brand">🛍️ MiniStore</Link>
      <nav>
        <Link href="/products">Products</Link>
        <Link href="/cart">Cart ({ready ? count : 0})</Link>
      </nav>
    </header>
  );
}
