import { Product } from "../utils/types";

const API_URL = "https://fakestoreapi.com/products";



export const productService = {
  async fetchProducts(): Promise<Product[]> {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Failed to fetch products");
    return res.json();
  },

  async addProduct(product: Omit<Product, "id">): Promise<Product> {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    return res.json();
  },

  async updateProduct(id: number, product: Partial<Product>): Promise<Product> {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    return res.json();
  },

  async deleteProduct(id: number): Promise<void> {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  },

  
};
