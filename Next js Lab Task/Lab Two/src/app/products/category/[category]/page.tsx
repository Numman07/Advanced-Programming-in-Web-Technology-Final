"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import axios from "axios";
import { Product } from "@/types/product";
import ProductCard from "@/custom_components/ProductCard";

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
      <h1>Category: {category}</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && products.length === 0 && (
        <p>No products in this category</p>
      )}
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
      <p>
        <Link href="/products">Back to products</Link>
      </p>
    </div>
  );
}
