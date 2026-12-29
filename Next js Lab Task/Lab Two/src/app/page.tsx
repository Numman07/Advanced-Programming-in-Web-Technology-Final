"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Product } from "@/types/product";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await axios.get("http://localhost:4000/products");
        setProducts(response.data.data);
      } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
          setError(error.response.data.message);
        } else {
          setError("Could not connect to the server. Is the backend running?");
        }
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  const totalProducts = products.length;
  const activeProducts = products.filter(
    (product) => product.isActive
  ).length;
  const totalStock = products.reduce(
    (sum, product) => sum + product.stock,
    0
  );

  return (
    <div>
      <h1 style={{ fontSize: "var(--heading-size)" }}>
        Product Inventory Dashboard
      </h1>
      <p>Manage your products easily in one place.</p>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="stats">
          <div className="stat-box">
            <h2>{totalProducts}</h2>
            <p>Total Products</p>
          </div>
          <div className="stat-box">
            <h2>{activeProducts}</h2>
            <p>Active Products</p>
          </div>
          <div className="stat-box">
            <h2>{totalStock}</h2>
            <p>Total Stock</p>
          </div>
        </div>
      )}
    </div>
  );
}
