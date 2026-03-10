const BASE_URL = "https://dummyjson.com";

async function request(path) {
  const response = await fetch(`${BASE_URL}${path}`);

  if (!response.ok) {
    throw new Error("Failed to load products.");
  }

  return response.json();
}

export async function fetchProducts(limit = 12, skip = 0) {
  const data = await request(`/products?limit=${limit}&skip=${skip}`);
  return data.products ?? [];
}

export async function fetchProductsByCategory(category) {
  if (!category || category === "all") {
    return fetchProducts(24, 0);
  }

  const data = await request(`/products/category/${category}`);
  return data.products ?? [];
}

export async function searchProducts(query) {
  if (!query?.trim()) {
    return fetchProducts(24, 0);
  }

  const data = await request(`/products/search?q=${encodeURIComponent(query.trim())}`);
  return data.products ?? [];
}
