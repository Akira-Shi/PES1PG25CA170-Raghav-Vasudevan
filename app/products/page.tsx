"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/lib/products";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [simulateFail, setSimulateFail] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const t = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        if (query.trim()) params.set("q", query.trim());
        if (simulateFail) params.set("fail", "1");
        const res = await fetch(`/api/products?${params}`, { signal: controller.signal });
        if (!res.ok) throw new Error(`Server responded with status ${res.status}`);
        setProducts(await res.json());
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
        setError((e as Error).message || "Network error");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 250); // debounce search
    return () => { clearTimeout(t); controller.abort(); };
  }, [query, simulateFail, retry]);

  return (
    <div>
      <h1>Products</h1>
      <div className="toolbar">
        <input
          type="search"
          placeholder="Search products…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search products"
        />
        <label className="toggle">
          <input type="checkbox" checked={simulateFail} onChange={(e) => setSimulateFail(e.target.checked)} />
          Simulate API failure
        </label>
      </div>

      {loading && <p className="muted">Loading products…</p>}
      {error && (
        <div className="alert">
          <strong>Couldn&apos;t load products.</strong> {error}.{" "}
          <button className="link" onClick={() => { setSimulateFail(false); setRetry((r) => r + 1); }}>Try again</button>
        </div>
      )}
      {!loading && !error && products.length === 0 && <p className="muted">No products match &ldquo;{query}&rdquo;.</p>}
      {!error && <div className="grid">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>}
    </div>
  );
}
