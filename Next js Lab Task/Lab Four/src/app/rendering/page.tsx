import Link from "next/link";

export default function RenderingPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Rendering: CSR, SSR and SSG</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        Same product data, three different ways of rendering.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Link
          href="/rendering/csr"
          className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:border-brand dark:border-gray-700 dark:bg-gray-800 dark:hover:border-blue-300"
        >
          <h2 className="text-xl font-bold text-brand dark:text-blue-300">CSR</h2>
          <p className="mt-1 text-gray-600 dark:text-gray-300">
            Client-Side Rendering. The browser loads the data.
          </p>
        </Link>
        <Link
          href="/rendering/ssr"
          className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:border-brand dark:border-gray-700 dark:bg-gray-800 dark:hover:border-blue-300"
        >
          <h2 className="text-xl font-bold text-brand dark:text-blue-300">SSR</h2>
          <p className="mt-1 text-gray-600 dark:text-gray-300">
            Server-Side Rendering. The server loads the data on every request.
          </p>
        </Link>
        <Link
          href="/rendering/ssg"
          className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:border-brand dark:border-gray-700 dark:bg-gray-800 dark:hover:border-blue-300"
        >
          <h2 className="text-xl font-bold text-brand dark:text-blue-300">SSG</h2>
          <p className="mt-1 text-gray-600 dark:text-gray-300">
            Static Site Generation. The page is made at build time.
          </p>
        </Link>
      </div>

    </div>
  );
}
