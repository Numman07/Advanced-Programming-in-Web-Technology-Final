"use client";

import { useState } from "react";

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
}: {
  initialValues: ProductFormValues;
  onSubmit: (values: ProductFormValues) => void;
  submitText: string;
}) {
  const [name, setName] = useState(initialValues.name);
  const [description, setDescription] = useState(initialValues.description);
  const [price, setPrice] = useState(String(initialValues.price));
  const [stock, setStock] = useState(
    initialValues.stock === undefined ? "" : String(initialValues.stock)
  );
  const [category, setCategory] = useState(initialValues.category);
  const [isActive, setIsActive] = useState(initialValues.isActive);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    onSubmit({
      name: name,
      description: description,
      price: Number(price),
      stock: stock === "" ? undefined : Number(stock),
      category: category,
      isActive: isActive,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <label>
        Name
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </label>
      <label>
        Description (optional)
        <input
          type="text"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </label>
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
        Stock (optional)
        <input
          type="number"
          value={stock}
          onChange={(event) => setStock(event.target.value)}
        />
      </label>
      <label>
        Category
        <input
          type="text"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        />
      </label>
      <label>
        <input
          type="checkbox"
          checked={isActive}
          onChange={(event) => setIsActive(event.target.checked)}
        />{" "}
        Active
      </label>
      <button type="submit">{submitText}</button>
    </form>
  );
}
