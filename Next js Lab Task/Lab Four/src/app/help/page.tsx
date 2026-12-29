export default function HelpPage() {
  return (
    <div className="max-w-2xl rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <h1 className="text-3xl font-bold text-brand dark:text-blue-300">Help</h1>
      <p className="mt-3">Use the Products page to see all products.</p>
      <p>Click View details on a product card to see full information.</p>
      <p>Use Add Product to create a product, Edit to change all fields.</p>
      <p>Use the Dark / Light button in the navbar to change the theme.</p>
      <p>Use the navbar links to move between pages.</p>
    </div>
  );
}
