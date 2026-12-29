"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import axios from "axios";
import { Product } from "@/types/product";
import ProductCard from "@/custom_components/ProductCard";
import SkeletonCards from "@/custom_components/SkeletonCards";

export default function CategoryPage() {
  const params = useParams();
  const category = decodeURIComponent(String(params.category));
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await axios.get(
          `http://localhost:4000/products/category/${encodeURIComponent(category)}`
        );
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
  }, [category]);

  function handleToggle(updatedProduct: Product) {
    setProducts(
      products.map((product) =>
        product.id === updatedProduct.id ? updatedProduct : product
      )
    );
  }

  function handleDelete(id: number) {
    setProducts(products.filter((product) => product.id !== id));
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Category: {category}</h1>
      <div className="mt-6">
        {loading && <SkeletonCards />}
        {error && (
          <div className="rounded-lg border border-red-300 bg-red-50 p-3 font-medium text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200">
            {error}
          </div>
        )}
        {!loading && !error && products.length === 0 && (
          <p className="text-gray-600 dark:text-gray-300">
            No products in this category
          </p>
        )}
        {!loading && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
      <Link
        href="/products"
        className="mt-6 inline-block font-bold text-brand hover:text-brand-dark hover:underline dark:text-blue-300"
      >
        Back to products
      </Link>
    </div>
  );
}
