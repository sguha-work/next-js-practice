# Redux Next.js TypeScript Example

A simple Next.js project demonstrating Redux integration with TypeScript.

## Features

- Next.js 14 with App Router
- TypeScript
- Redux Toolkit for state management
- Fetches products from DummyJSON API on page load
- Displays products in a table format

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with Redux provider
│   ├── page.tsx            # Main page component
│   ├── ReduxProvider.tsx   # Redux provider wrapper
│   └── globals.css         # Global styles
├── store/
│   ├── store.ts            # Redux store configuration
│   ├── productsSlice.ts    # Products slice with async thunk
│   └── hooks.ts            # Typed Redux hooks
└── package.json
```

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## How It Works

- On page load, the `page.tsx` component dispatches `fetchProducts()` action
- The async thunk fetches data from `https://dummyjson.com/products`
- Products are stored in Redux store via `productsSlice`
- The component reads from Redux store and displays products in a table

