"use client";

import { useState } from "react";
import Button from "./Button";

export type ProductFormValues = {
  name: string;
  description: string;
  price: number;
  stock: number | undefined;
  category: string;
  isActive: boolean;
};

export default function ProductForm({
  initialValues,
  onSubmit,
  submitText,
  saving,
}: {
  initialValues: ProductFormValues;
  onSubmit: (values: ProductFormValues) => void;
  submitText: string;
  saving: boolean;
}) {
  const [name, setName] = useState(initialValues.name);
  const [description, setDescription] = useState(initialValues.description);
  const [price, setPrice] = useState(String(initialValues.price));
  const [stock, setStock] = useState(
    initialValues.stock === undefined ? "" : String(initialValues.stock)
  );
  const [category, setCategory] = useState(initialValues.category);
  const [isActive, setIsActive] = useState(initialValues.isActive);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    onSubmit({
      name: name,
      description: description,
      price: Number(price),
      stock: stock === "" ? undefined : Number(stock),
      category: category,
      isActive: isActive,
    });
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100";
  const invalidClass =
    "w-full rounded-lg border border-red-500 bg-white px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500 dark:bg-gray-800 dark:text-gray-100";
  const labelClass = "mb-1 block font-bold";

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex max-w-md flex-col gap-4">
      <div>
        <label htmlFor="name" className={labelClass}>
          Name
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className={submitted && name === "" ? invalidClass : inputClass}
        />
      </div>
      <div>
        <label htmlFor="description" className={labelClass}>
          Description (optional)
        </label>
        <input
          id="description"
          type="text"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="price" className={labelClass}>
          Price
        </label>
        <input
          id="price"
          type="number"
          step="0.01"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
          className={
            submitted && Number(price) <= 0 ? invalidClass : inputClass
          }
        />
      </div>
      <div>
        <label htmlFor="stock" className={labelClass}>
          Stock (optional)
        </label>
        <input
          id="stock"
          type="number"
          value={stock}
          onChange={(event) => setStock(event.target.value)}
          className={
            submitted && stock !== "" && Number(stock) < 0
              ? invalidClass
              : inputClass
          }
        />
      </div>
      <div>
        <label htmlFor="category" className={labelClass}>
          Category
        </label>
        <input
          id="category"
          type="text"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className={submitted && category === "" ? invalidClass : inputClass}
        />
      </div>
      <label htmlFor="isActive" className="flex items-center gap-2 font-bold">
        <input
          id="isActive"
          type="checkbox"
          checked={isActive}
          onChange={(event) => setIsActive(event.target.checked)}
          className="h-4 w-4"
        />
        Active
      </label>
      <div>
        <Button variant="primary" type="submit" disabled={saving}>
          {saving ? "Saving..." : submitText}
        </Button>
      </div>
    </form>
  );
}
