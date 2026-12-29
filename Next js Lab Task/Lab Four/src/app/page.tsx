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
      <h1 className="text-4xl font-bold text-brand dark:text-blue-300">
        Product Inventory Dashboard
      </h1>
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        Manage your products easily in one place.
      </p>

      {loading && (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((number) => (
            <div
              key={number}
              className="h-24 animate-pulse rounded-xl bg-gray-300 dark:bg-gray-700"
            ></div>
          ))}
        </div>
      )}
      {error && (
        <div className="mt-4 rounded-lg border border-red-300 bg-red-50 p-3 font-medium text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
            <h2 className="text-3xl font-bold">{totalProducts}</h2>
            <p className="text-gray-600 dark:text-gray-300">Total Products</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
            <h2 className="text-3xl font-bold">{activeProducts}</h2>
            <p className="text-gray-600 dark:text-gray-300">Active Products</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
            <h2 className="text-3xl font-bold">{totalStock}</h2>
            <p className="text-gray-600 dark:text-gray-300">Total Stock</p>
          </div>
        </div>
      )}
    </div>
  );
}
