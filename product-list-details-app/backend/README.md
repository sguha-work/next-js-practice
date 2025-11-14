# Backend (simple Express API)

This folder contains a minimal Express server (ESM) that exposes two GET endpoints backed by `products.json`.

Endpoints:
- `GET /products` - returns a list of products with fields: `id`, `productName`, `title`, `type`, `price`, `image`.
- `GET /products/:id` - returns the full product object with all details for the given `id`.


Requirements:

- Node.js 18+ recommended (works with Node 16+ but Node 18+ has better ESM and stable features).

How to run:

1. Install dependencies:

```bash
cd backend
npm install express
```

2. Start server:

```bash
npm start
```

3. Test endpoints:

```bash
curl http://localhost:3000/products
curl http://localhost:3000/products/1
```
