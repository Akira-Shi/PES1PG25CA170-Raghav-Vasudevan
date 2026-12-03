"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { formatPrice } from "@/lib/products";

export default function CartPage() {
  const { items, count, subtotal, ready, setQuantity, removeFromCart, clearCart } = useCart();

  if (!ready) return <p className="muted">Loading cart…</p>;

  if (items.length === 0) {
    return (
      <div className="center">
        <h1>Your cart is empty</h1>
        <Link href="/products" className="btn">Browse products</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Cart ({count} {count === 1 ? "item" : "items"})</h1>
      <ul className="list">
        {items.map(({ product, quantity }) => (
          <li key={product.id} className="row">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={product.image} alt="" width={80} height={60} />
            <div className="grow">
              <Link href={`/products/${product.id}`}><strong>{product.name}</strong></Link>
              <div className="muted">{formatPrice(product.price)} each</div>
            </div>
            <div className="qty">
              <button onClick={() => setQuantity(product.id, quantity - 1)} aria-label="Decrease quantity">−</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(product.id, quantity + 1)} aria-label="Increase quantity">+</button>
            </div>
            <div className="lineTotal">{formatPrice(product.price * quantity)}</div>
            <button className="link danger" onClick={() => removeFromCart(product.id)}>Remove</button>
          </li>
        ))}
      </ul>
      <div className="summary">
        <div className="sumRow"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
        <div className="actions">
          <button className="link danger" onClick={clearCart}>Clear cart</button>
          <Link href="/checkout" className="btn">Proceed to checkout</Link>
        </div>
      </div>
    </div>
  );
}
