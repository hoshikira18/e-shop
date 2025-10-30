const BASE = 'https://dummyjson.com';

export async function getProducts({ limit = 10, skip = 0, search = '' } = {}) {
  try {
    const q = search ? `&q=${encodeURIComponent(search)}` : '';
    const res = await fetch(`${BASE}/products?limit=${limit}&skip=${skip}${q}`);
    if (!res.ok) throw new Error('Failed to fetch products');
    const json = await res.json();
    // dummyjson returns { products: [], total, skip, limit }
    return { data: json.products || [], total: json.total || 0 };
  } catch (err) {
    throw err;
  }
}

export async function getProduct(id) {
  try {
    const res = await fetch(`${BASE}/products/${id}`);
    if (!res.ok) throw new Error('Failed to fetch product');
    return await res.json();
  } catch (err) {
    throw err;
  }
}
