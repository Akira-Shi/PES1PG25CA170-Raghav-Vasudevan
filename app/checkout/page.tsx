"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { formatPrice } from "@/lib/products";

const SHIPPING_FLAT = 99;
const FREE_SHIPPING_ABOVE = 5000;
const TAX_RATE = 0.18;

export default function CheckoutPage() {
  const { items, subtotal, ready } = useCart();

  if (!ready) return <p className="muted">Loading…</p>;
  if (items.length === 0) {
    return (
      <div className="center">
        <h1>Nothing to check out</h1>
        <Link href="/products" className="btn">Browse products</Link>
      </div>
    );
  }

  const shipping = subtotal >= FREE_SHIPPING_ABOVE ? 0 : SHIPPING_FLAT;
  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + shipping + tax;

  return (
    <div>
      <h1>Checkout summary</h1>
      <table className="table">
        <thead><tr><th>Item</th><th>Qty</th><th>Price</th><th>Total</th></tr></thead>
        <tbody>
          {items.map(({ product, quantity }) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{quantity}</td>
              <td>{formatPrice(product.price)}</td>
              <td>{formatPrice(product.price * quantity)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="summary">
        <div className="sumRow"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
        <div className="sumRow"><span>Shipping {shipping === 0 && "(free over ₹5,000)"}</span><span>{formatPrice(shipping)}</span></div>
        <div className="sumRow"><span>GST (18%)</span><span>{formatPrice(tax)}</span></div>
        <div className="sumRow totalRow"><span>Total</span><strong>{formatPrice(total)}</strong></div>
        <p className="muted">Demo only – no payment is processed.</p>
        <Link href="/cart" className="link">← Edit cart</Link>
      </div>
    </div>
  );
}
