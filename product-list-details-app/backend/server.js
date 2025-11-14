import express from 'express';
import { readFile, stat } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';

const app = express();
app.use(cors());  // Enable CORS for all routes

const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_PATH = path.join(__dirname, 'products.json');

// simple in-memory cache to avoid re-reading file on every request
let productsCache = null;
let cacheMtime = 0;

async function loadProducts(force = false) {
  if (!force && productsCache) return productsCache;

  const fileStat = await stat(DATA_PATH);
  const mtime = fileStat.mtimeMs;
  if (!force && productsCache && mtime === cacheMtime) return productsCache;

  const raw = await readFile(DATA_PATH, 'utf8');
  productsCache = JSON.parse(raw);
  cacheMtime = mtime;
  return productsCache;
}

app.get('/products', async (req, res) => {
  try {
    const products = await loadProducts();
    const list = products.map(({ id, productName, title, type, price, image }) => ({
      id,
      productName,
      title,
      type,
      price,
      image
    }));
    res.json(list);
  } catch (err) {
    console.error('GET /products error', err);
    res.status(500).json({ error: 'Failed to load products' });
  }
});

app.get('/products/:id', async (req, res) => {
  try {
    const products = await loadProducts();
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).json({ error: 'Invalid product id' });
    const product = products.find(p => p.id === id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    console.error('GET /products/:id error', err);
    res.status(500).json({ error: 'Failed to load product' });
  }
});

app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
