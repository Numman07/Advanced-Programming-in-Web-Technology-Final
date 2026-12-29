export default function RenderInfo({ label }: { label: string }) {
  const currentTime = new Date().toLocaleString();

  return (
    <p className="mt-2 text-gray-600 dark:text-gray-300">
      {label} - Rendered at: {currentTime}
    </p>
  );
}
