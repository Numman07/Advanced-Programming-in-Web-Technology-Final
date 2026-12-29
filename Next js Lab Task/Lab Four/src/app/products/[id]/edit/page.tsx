"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { Product } from "@/types/product";
import ProductForm, {
  ProductFormValues,
} from "@/custom_components/ProductForm";

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadProduct() {
      try {
        const response = await axios.get(
          `http://localhost:4000/products/${id}`
        );
        setProduct(response.data.data);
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
    loadProduct();
  }, [id]);

  async function handleSubmit(values: ProductFormValues) {
    try {
      setSaving(true);
      await axios.put(`http://localhost:4000/products/${id}`, {
        name: values.name,
        description: values.description,
        price: values.price,
        stock: values.stock === undefined ? 0 : values.stock,
        category: values.category,
        isActive: values.isActive,
      });
      router.push(`/products/${id}`);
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

  if (loading) {
    return (
      <div className="h-64 max-w-md animate-pulse rounded-xl bg-gray-300 dark:bg-gray-700"></div>
    );
  }

  if (!product) {
    return (
      <div className="rounded-lg border border-red-300 bg-red-50 p-3 font-medium text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200">
        {error}
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Edit Product</h1>
      {error && (
        <div className="mt-4 max-w-md rounded-lg border border-red-300 bg-red-50 p-3 font-medium text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200">
          {error}
        </div>
      )}
      <ProductForm
        initialValues={{
          name: product.name,
          description: product.description ? product.description : "",
          price: Number(product.price),
          stock: product.stock,
          category: product.category,
          isActive: product.isActive,
        }}
        onSubmit={handleSubmit}
        submitText="Save Changes"
        saving={saving}
      />
    </div>
  );
}
