import Link from "next/link";
export default function NotFound() {
  return (
    <div className="center">
      <h1>404 – Not found</h1>
      <p>We couldn&apos;t find that page or product.</p>
      <Link href="/products" className="btn">Back to products</Link>
    </div>
  );
}
