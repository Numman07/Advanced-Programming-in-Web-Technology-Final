import Link from "next/link";
import axios from "axios";
import { Product } from "@/types/product";
import RenderInfo from "@/custom_components/RenderInfo";

export const dynamic = "force-static";

export default async function SsgPage() {
  let products: Product[] = [];
  let error = "";

  try {
    const response = await axios.get("http://localhost:4000/products");
    products = response.data.data;
  } catch (err) {
    if (axios.isAxiosError(err) && err.response) {
      error = err.response.data.message;
    } else {
      error = "Could not connect to the server. Is the backend running?";
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">SSG - Static Site Generation</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        This page was made at build time, with the data from that time.
      </p>
      <RenderInfo label="SSG" />

      {error && (
        <div className="mt-4 rounded-lg border border-red-300 bg-red-50 p-3 font-medium text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200">
          {error}
        </div>
      )}

      <ul className="mt-4 list-disc space-y-1 pl-5">
        {products.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>

      <Link
        href="/rendering"
        className="mt-6 inline-block font-bold text-brand hover:text-brand-dark hover:underline dark:text-blue-300"
      >
        Back to rendering
      </Link>
    </div>
  );
}
