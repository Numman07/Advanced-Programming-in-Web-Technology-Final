"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import axios from "axios";
import { Product } from "@/types/product";
import PriceStockForm from "@/custom_components/PriceStockForm";
import Button from "@/custom_components/Button";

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
    return (
      <div className="h-64 max-w-md animate-pulse rounded-xl bg-gray-300 dark:bg-gray-700"></div>
    );
  }

  if (error) {
    return (
      <div>
        <div className="rounded-lg border border-red-300 bg-red-50 p-3 font-medium text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200">
          {error}
        </div>
        <Link
          href="/products"
          className="mt-4 inline-block font-bold text-brand hover:text-brand-dark hover:underline dark:text-blue-300"
        >
          Back to products
        </Link>
      </div>
    );
  }

  if (!product) {
    return <p>Product not found</p>;
  }

  return (
    <div>
      <div className="max-w-md rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <h1 className="text-3xl font-bold text-brand dark:text-blue-300">
          {product.name}
        </h1>
        <p className="mt-2">ID: {product.id}</p>
        <p>
          Description:{" "}
          {product.description ? product.description : "No description"}
        </p>
        <p>Price: ${Number(product.price).toFixed(2)}</p>
        <p>Stock: {product.stock}</p>
        <p>Category: {product.category}</p>
        <p className="mt-2 flex flex-wrap gap-2">
          {product.isActive ? (
            <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-bold text-green-800 dark:bg-green-900 dark:text-green-200">
              Active
            </span>
          ) : (
            <span className="rounded-full bg-gray-200 px-2 py-1 text-xs font-bold text-gray-700 dark:bg-gray-700 dark:text-gray-200">
              Inactive
            </span>
          )}
          {product.stock < 10 && (
            <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-bold text-red-800 dark:bg-red-900 dark:text-red-200">
              Low stock
            </span>
          )}
        </p>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
          Created At: {product.createdAt}
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Updated At: {product.updatedAt}
        </p>
        <div className="mt-4 flex gap-2">
          <Link
            href={`/products/${product.id}/edit`}
            className="rounded-lg bg-brand px-4 py-2 font-medium text-white hover:bg-brand-dark"
          >
            Edit
          </Link>
          <Button variant="secondary" type="button" onClick={handleToggle}>
            Toggle Active
          </Button>
        </div>
      </div>

      <PriceStockForm product={product} onUpdated={loadProduct} />

      <Link
        href="/products"
        className="mt-6 inline-block font-bold text-brand hover:text-brand-dark hover:underline dark:text-blue-300"
      >
        Back to products
      </Link>
    </div>
  );
}
