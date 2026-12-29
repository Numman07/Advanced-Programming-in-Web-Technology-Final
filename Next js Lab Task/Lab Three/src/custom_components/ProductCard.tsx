"use client";

import { useState } from "react";
import Link from "next/link";
import axios from "axios";
import { Product } from "@/types/product";
import Button from "./Button";

export default function ProductCard({
  product,
  onToggle,
  onDelete,
}: {
  product: Product;
  onToggle: (updatedProduct: Product) => void;
  onDelete: (id: number) => void;
}) {
  const [error, setError] = useState("");

  async function handleToggle() {
    try {
      const response = await axios.patch(
        `http://localhost:4000/products/${product.id}/toggle`
      );
      onToggle(response.data.data);
      setError("");
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        setError(error.response.data.message);
      } else {
        setError("Could not connect to the server");
      }
    }
  }

  async function handleDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${product.name}?`
    );
    if (!confirmed) {
      return;
    }
    try {
      await axios.delete(`http://localhost:4000/products/${product.id}`);
      onDelete(product.id);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        setError(error.response.data.message);
      } else {
        setError("Could not connect to the server");
      }
    }
  }

  return (
    <div
      className={`rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800 ${
        product.isActive ? "" : "opacity-60"
      }`}
    >
      <h3 className="text-lg font-bold text-brand dark:text-blue-300">
        {product.name}
      </h3>
      <p className="text-gray-600 dark:text-gray-300">
        Category: {product.category}
      </p>
      <p>Price: ${Number(product.price).toFixed(2)}</p>
      <p>Stock: {product.stock}</p>
      <p className="text-gray-600 dark:text-gray-300">
        {product.description ? product.description : "No description"}
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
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
      </div>
      {error && (
        <div className="mt-2 rounded-lg border border-red-300 bg-red-50 p-2 text-sm font-medium text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200">
          {error}
        </div>
      )}
      <Link
        href={`/products/${product.id}`}
        className="mt-3 inline-block font-bold text-brand hover:text-brand-dark hover:underline dark:text-blue-300 dark:hover:text-blue-200"
      >
        View details
      </Link>
      <div className="mt-3 flex gap-2">
        <Button variant="secondary" type="button" onClick={handleToggle}>
          Toggle Active
        </Button>
        <Button variant="danger" type="button" onClick={handleDelete}>
          Delete
        </Button>
      </div>
    </div>
  );
}
