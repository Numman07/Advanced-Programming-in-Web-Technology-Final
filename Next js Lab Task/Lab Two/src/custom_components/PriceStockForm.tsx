"use client";

import { useState } from "react";
import axios from "axios";
import { Product } from "@/types/product";

export default function PriceStockForm({
  product,
  onUpdated,
}: {
  product: Product;
  onUpdated: () => void;
}) {
  const [price, setPrice] = useState(String(Number(product.price)));
  const [stock, setStock] = useState(String(product.stock));
  const [error, setError] = useState("");

  async function handleUpdate() {
    try {
      await axios.patch(`http://localhost:4000/products/${product.id}`, {
        price: Number(price),
        stock: Number(stock),
      });
      setError("");
      onUpdated();
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        const message = error.response.data.message;
        if (Array.isArray(message)) {
          setError(message.join(", "));
        } else {
          setError(message);
        }
      } else {
        setError("Could not connect to the server");
      }
    }
  }

  return (
    <div className="product-form">
      <h3>Update Price and Stock</h3>
      {error && <p className="error">{error}</p>}
      <label>
        Price
        <input
          type="number"
          step="0.01"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
        />
      </label>
      <label>
        Stock
        <input
          type="number"
          value={stock}
          onChange={(event) => setStock(event.target.value)}
        />
      </label>
      <button type="button" onClick={handleUpdate}>
        Update
      </button>
    </div>
  );
}
