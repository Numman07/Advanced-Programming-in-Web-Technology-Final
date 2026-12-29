"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import ProductForm, {
  ProductFormValues,
} from "@/custom_components/ProductForm";

export default function NewProductPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(values: ProductFormValues) {
    const data: {
      name: string;
      description?: string;
      price: number;
      stock?: number;
      category: string;
      isActive: boolean;
    } = {
      name: values.name,
      price: values.price,
      category: values.category,
      isActive: values.isActive,
    };
    if (values.description !== "") {
      data.description = values.description;
    }
    if (values.stock !== undefined) {
      data.stock = values.stock;
    }

    try {
      setSaving(true);
      await axios.post("http://localhost:4000/products", data);
      router.push("/products");
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        const message = error.response.data.message;
        if (Array.isArray(message)) {
          setError(message.join(", "));
        } else {
          setError(message);
        }
      } else {
        setError("Could not connect to the server. Is the backend running?");
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Add Product</h1>
      {error && (
        <div className="mt-4 max-w-md rounded-lg border border-red-300 bg-red-50 p-3 font-medium text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200">
          {error}
        </div>
      )}
      <ProductForm
        initialValues={{
          name: "",
          description: "",
          price: 0,
          stock: undefined,
          category: "",
          isActive: true,
        }}
        onSubmit={handleSubmit}
        submitText="Add Product"
        saving={saving}
      />
    </div>
  );
}
