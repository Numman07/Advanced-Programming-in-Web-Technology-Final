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
    }
  }

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!product) {
    return <p className="error">{error}</p>;
  }

  return (
    <div>
      <h1>Edit Product</h1>
      {error && <p className="error">{error}</p>}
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
      />
    </div>
  );
}
