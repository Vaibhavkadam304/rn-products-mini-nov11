import client from "./client";

// List
export async function fetchProducts({ limit = 30, skip = 0, q } = {}) {
  const url = q ? `/products/search?q=${encodeURIComponent(q)}` : `/products`;
  const { data } = await client.get(url, { params: !q ? { limit, skip } : {} });
  return data.products || [];
}

// Detail
export async function fetchProductById(id) {
  const { data } = await client.get(`/product/${id}`);
  return data;
}