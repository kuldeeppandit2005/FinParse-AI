// src/components/ui/Button.jsx

export default function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  disabled = false,
}) {
  const base =
    "px-4 py-2 rounded-lg font-medium transition-all duration-200 text-sm";

  const variants = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-300",
    secondary:
      "bg-gray-200 text-gray-700 hover:bg-gray-300 active:bg-gray-400 disabled:bg-gray-100",
    outline:
      "border border-gray-300 text-gray-700 hover:bg-gray-100 active:bg-gray-200",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
