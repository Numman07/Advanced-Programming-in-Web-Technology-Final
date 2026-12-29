"use client";

import { useState } from "react";
import Link from "next/link";
import axios from "axios";
import { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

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
    <div className={styles.card}>
      <h3>{product.name}</h3>
      <p>Category: {product.category}</p>
      <p>Price: ${Number(product.price).toFixed(2)}</p>
      <p>Stock: {product.stock}</p>
      <p>{product.description ? product.description : "No description"}</p>
      <p>{product.isActive ? "Active" : "Inactive"}</p>
      {error && <p className="error">{error}</p>}
      <Link href={`/products/${product.id}`}>View details</Link>
      <div className="card-buttons">
        <button type="button" onClick={handleToggle}>
          Toggle Active
        </button>
        <button type="button" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}
