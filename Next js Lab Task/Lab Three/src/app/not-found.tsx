import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <h1 className="text-3xl font-bold text-brand dark:text-blue-300">
        404 - Page Not Found
      </h1>
      <p className="mt-2 text-gray-700 dark:text-gray-200">
        The page or product you are looking for does not exist.
      </p>
      <Link
        href="/products"
        className="mt-4 inline-block font-bold text-brand hover:text-brand-dark hover:underline dark:text-blue-300"
      >
        Back to products
      </Link>
    </div>
  );
}
