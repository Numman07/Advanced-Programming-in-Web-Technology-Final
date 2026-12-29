"use client";

import { useState } from "react";
import axios from "axios";
import { Product } from "@/types/product";
import Button from "./Button";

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
  const [saving, setSaving] = useState(false);

  async function handleUpdate() {
    try {
      setSaving(true);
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
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100";
  const invalidClass =
    "w-full rounded-lg border border-red-500 bg-white px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500 dark:bg-gray-800 dark:text-gray-100";

  return (
    <div className="mt-6 max-w-md rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="text-lg font-bold">Update Price and Stock</h3>
      {error && (
        <div className="mt-2 rounded-lg border border-red-300 bg-red-50 p-3 font-medium text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200">
          {error}
        </div>
      )}
      <div className="mt-3">
        <label htmlFor="update-price" className="mb-1 block font-bold">
          Price
        </label>
        <input
          id="update-price"
          type="number"
          step="0.01"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
          className={Number(price) <= 0 ? invalidClass : inputClass}
        />
      </div>
      <div className="mt-3">
        <label htmlFor="update-stock" className="mb-1 block font-bold">
          Stock
        </label>
        <input
          id="update-stock"
          type="number"
          value={stock}
          onChange={(event) => setStock(event.target.value)}
          className={Number(stock) < 0 ? invalidClass : inputClass}
        />
      </div>
      <div className="mt-4">
        <Button
          variant="primary"
          type="button"
          onClick={handleUpdate}
          disabled={saving}
        >
          {saving ? "Updating..." : "Update"}
        </Button>
      </div>
    </div>
  );
}
