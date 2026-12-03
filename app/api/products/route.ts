import { NextResponse } from "next/server";
import { products } from "@/lib/products";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  // Used by the UI to demonstrate the error state
  if (searchParams.get("fail") === "1") {
    return NextResponse.json({ error: "Simulated server failure" }, { status: 500 });
  }

  const q = (searchParams.get("q") ?? "").trim().toLowerCase();
  if (q.length > 100) {
    return NextResponse.json({ error: "Search query too long" }, { status: 400 });
  }
  const result = q
    ? products.filter((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
    : products;
  return NextResponse.json(result);
}
