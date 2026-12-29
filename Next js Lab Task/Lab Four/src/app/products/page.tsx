"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { Product } from "@/types/product";
import ProductCard from "@/custom_components/ProductCard";
import Button from "@/custom_components/Button";
import SkeletonCards from "@/custom_components/SkeletonCards";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadAllProducts() {
    try {
      const response = await axios.get("http://localhost:4000/products");
      const allProducts: Product[] = response.data.data;
      setProducts(allProducts);

      const categoryList: string[] = [];
      for (const product of allProducts) {
        if (!categoryList.includes(product.category)) {
          categoryList.push(product.category);
        }
      }
      setCategories(categoryList);
      setError("");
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

  useEffect(() => {
    async function load() {
      await loadAllProducts();
    }
    load();
  }, []);

  async function handleSearch() {
    if (keyword.trim() === "") {
      setLoading(true);
      loadAllProducts();
      return;
    }
    try {
      setLoading(true);
      const response = await axios.get(
        `http://localhost:4000/products/search?keyword=${keyword}`
      );
      setProducts(response.data.data);
      setError("");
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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Products</h1>
        <Link
          href="/products/new"
          className="rounded-lg bg-brand px-4 py-2 font-medium text-white hover:bg-brand-dark"
        >
          Add Product
        </Link>
      </div>

      <div className="mt-4 flex flex-wrap items-end gap-2">
        <div>
          <label htmlFor="search" className="mb-1 block font-bold">
            Search by name
          </label>
          <input
            id="search"
            type="text"
            placeholder="Type a product name"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
          />
        </div>
        <Button
          variant="primary"
          type="button"
          onClick={handleSearch}
          disabled={loading}
        >
          Search
        </Button>
      </div>

      <p className="mt-4 flex flex-wrap items-center gap-2">
        <span className="font-bold">Categories:</span>
        {categories.map((category) => (
          <Link
            key={category}
            href={`/products/category/${encodeURIComponent(category)}`}
            className="rounded-full bg-blue-100 px-3 py-1 text-sm font-bold text-brand-dark hover:bg-blue-200 dark:bg-gray-700 dark:text-blue-200 dark:hover:bg-gray-600"
          >
            {category}
          </Link>
        ))}
      </p>

      <div className="mt-6">
        {loading && <SkeletonCards />}
        {error && (
          <div className="rounded-lg border border-red-300 bg-red-50 p-3 font-medium text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200">
            {error}
          </div>
        )}
        {!loading && !error && products.length === 0 && (
          <p className="text-gray-600 dark:text-gray-300">No products yet</p>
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
    </div>
  );
}
