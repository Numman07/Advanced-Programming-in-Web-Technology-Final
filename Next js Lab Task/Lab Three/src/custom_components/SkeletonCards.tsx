export default function SkeletonCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((number) => (
        <div
          key={number}
          className="animate-pulse rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800"
        >
          <div className="h-5 w-3/4 rounded bg-gray-300 dark:bg-gray-600"></div>
          <div className="mt-3 h-4 w-1/2 rounded bg-gray-300 dark:bg-gray-600"></div>
          <div className="mt-2 h-4 w-2/3 rounded bg-gray-300 dark:bg-gray-600"></div>
          <div className="mt-2 h-4 w-1/3 rounded bg-gray-300 dark:bg-gray-600"></div>
        </div>
      ))}
    </div>
  );
}
