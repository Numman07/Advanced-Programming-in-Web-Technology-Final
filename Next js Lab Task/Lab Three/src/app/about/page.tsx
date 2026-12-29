export default function AboutPage() {
  return (
    <div className="max-w-2xl rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <h1 className="text-3xl font-bold text-brand dark:text-blue-300">
        About This Project
      </h1>
      <p className="mt-3 text-gray-700 dark:text-gray-200">
        This is a Product Inventory Dashboard built with Next.js. It shows
        products, product details and simple inventory statistics. Product
        data comes from a NestJS backend API.
      </p>
      <p className="mt-3">
        <span className="font-bold">Name:</span> Md. Numman
      </p>
      <p>
        <span className="font-bold">ID:</span> 23-54538-3
      </p>
    </div>
  );
}
