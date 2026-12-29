"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import axios from "axios";
import { Product } from "@/types/product";
import PriceStockForm from "@/custom_components/PriceStockForm";

export default function ProductDetailsPage() {
  const params = useParams();
  const id = params.id;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProduct = useCallback(async () => {
    try {
      const response = await axios.get(
        `http://localhost:4000/products/${id}`
      );
      setProduct(response.data.data);
      setError("");
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        if (error.response.status === 404) {
          setError(`Product not found: ${error.response.data.message}`);
        } else {
          setError(error.response.data.message);
        }
      } else {
        setError("Could not connect to the server. Is the backend running?");
      }
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    async function load() {
      await loadProduct();
    }
    load();
  }, [loadProduct]);

  async function handleToggle() {
    try {
      const response = await axios.patch(
        `http://localhost:4000/products/${id}/toggle`
      );
      setProduct(response.data.data);
      setError("");
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        setError(error.response.data.message);
      } else {
        setError("Could not connect to the server");
      }
    }
  }

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return (
      <div>
        <p className="error">{error}</p>
        <Link href="/products">Back to products</Link>
      </div>
    );
  }

  if (!product) {
    return <p>Product not found</p>;
  }

  return (
    <div>
      <h1>{product.name}</h1>
      <p>ID: {product.id}</p>
      <p>
        Description:{" "}
        {product.description ? product.description : "No description"}
      </p>
      <p>Price: ${Number(product.price).toFixed(2)}</p>
      <p>Stock: {product.stock}</p>
      <p>Category: {product.category}</p>
      <p>Status: {product.isActive ? "Active" : "Inactive"}</p>
      <p>Created At: {product.createdAt}</p>
      <p>Updated At: {product.updatedAt}</p>

      <p>
        <Link href={`/products/${product.id}/edit`}>Edit</Link>
      </p>
      <button type="button" onClick={handleToggle}>
        Toggle Active
      </button>

      <PriceStockForm product={product} onUpdated={loadProduct} />

      <p>
        <Link href="/products">Back to products</Link>
      </p>
    </div>
  );
}
