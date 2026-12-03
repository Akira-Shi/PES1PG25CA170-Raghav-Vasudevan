# MiniStore – E-Commerce Store (Next.js App Router + TypeScript)

Product catalog, search, dynamic product pages, cart and checkout summary. Synthetic data only; no payment processing.

## Run locally
```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start   # production check
```

## Deploy
1. `git init && git add . && git commit -m "E-commerce store"` and push to GitHub (`.env*` and `node_modules` are git-ignored).
2. Import the repo in Vercel (framework auto-detected as Next.js). No environment variables are needed.

## Routes
| Route | Purpose |
|---|---|
| `/products` | Grid fetched from `/api/products`, search, loading/error states |
| `/products/[id]` | Dynamic detail page; unknown id → 404 UI |
| `/cart` | Quantity +/−, remove, clear, live count and subtotal |
| `/checkout` | Read-only summary: subtotal + shipping + 18% GST = total |
| `/api/products` | GET; `?q=` search, `?fail=1` simulates a 500 |

## Test checklist
- Open a product → Add to Cart twice → quantity becomes 2 in the cart.
- Change quantity with +/−; at 0 the item is removed. Click Remove / Clear cart.
- `/products/999` shows the not-found page.
- On `/products` tick "Simulate API failure" → error message with "Try again".
- Search "mug" → one result; search "zzz" → "No products match".
- Checkout total equals cart subtotal + shipping + tax.

## How the concepts contribute
1. **Dynamic routes** – `app/products/[id]/page.tsx` reads `params.id`, looks the product up on the server and calls `notFound()` for unknown ids, so one file serves every product URL.
2. **State management** – `CartProvider` (Context + `useReducer`) holds the cart. Header count, cart page and checkout all read the same state, so they update instantly; it is persisted to `localStorage`.
3. **API integration** – `/products` is a Client Component that fetches `/api/products` (a Route Handler backed by `lib/products.ts`), with loading, error, empty and retry states.
