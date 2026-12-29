export default function Button({
  variant,
  type,
  onClick,
  disabled,
  children,
}: {
  variant: "primary" | "secondary" | "danger";
  type: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  let colorClasses = "bg-brand text-white hover:bg-brand-dark";
  if (variant === "secondary") {
    colorClasses =
      "bg-white text-gray-800 border border-gray-300 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600 dark:hover:bg-gray-700";
  }
  if (variant === "danger") {
    colorClasses = "bg-red-600 text-white hover:bg-red-700";
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${colorClasses} rounded-lg px-4 py-2 font-medium disabled:cursor-not-allowed disabled:opacity-50`}
    >
      {children}
    </button>
  );
}
