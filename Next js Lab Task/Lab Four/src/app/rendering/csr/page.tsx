"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { Product } from "@/types/product";

export default function CsrPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [browserTime, setBrowserTime] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await axios.get("http://localhost:4000/products");
        setProducts(response.data.data);
        setBrowserTime(new Date().toLocaleString());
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

  return (
    <div>
      <h1 className="text-3xl font-bold">CSR - Client-Side Rendering</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        The data comes to the browser after the page opens.
      </p>
      {browserTime && (
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          Browser got the data at: {browserTime}
        </p>
      )}

      {loading && <p className="mt-4">Loading...</p>}
      {error && (
        <div className="mt-4 rounded-lg border border-red-300 bg-red-50 p-3 font-medium text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200">
          {error}
        </div>
      )}

      <ul className="mt-4 list-disc space-y-1 pl-5">
        {products.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>

      <Link
        href="/rendering"
        className="mt-6 inline-block font-bold text-brand hover:text-brand-dark hover:underline dark:text-blue-300"
      >
        Back to rendering
      </Link>
    </div>
  );
}
