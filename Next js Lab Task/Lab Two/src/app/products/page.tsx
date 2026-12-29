"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { Product } from "@/types/product";
import ProductCard from "@/custom_components/ProductCard";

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
      <h1>Products</h1>
      <p>
        <Link href="/products/new">Add Product</Link>
      </p>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search by name"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
        />
        <button type="button" onClick={handleSearch}>
          Search
        </button>
      </div>

      <p>
        Categories:{" "}
        {categories.map((category) => (
          <span key={category}>
            <Link href={`/products/category/${encodeURIComponent(category)}`}>
              {category}
            </Link>{" "}
          </span>
        ))}
      </p>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && products.length === 0 && <p>No products yet</p>}

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}
