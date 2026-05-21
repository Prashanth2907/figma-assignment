export default function Button({
  children,
  variant = "primary",   // primary | secondary | ghost | danger
  size = "md",           // sm | md | lg
  onClick,
  disabled = false,
  fullWidth = false,
  icon: Icon,
}) {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold " +
    "rounded-md transition-all duration-150 cursor-pointer border " +
    "disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:   "bg-brand-600 text-white border-brand-600 hover:bg-brand-700",
    secondary: "bg-white text-brand-600 border-brand-200 hover:bg-brand-50",
    ghost:     "bg-transparent text-gray-600 border-transparent hover:bg-gray-100",
    danger:    "bg-red-600 text-white border-red-600 hover:bg-red-700",
  };

  const sizes = {
    sm: "text-xs px-3 py-1.5",
    md: "text-sm px-4 py-2.5",
    lg: "text-base px-6 py-3",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${sizes[size]} ${fullWidth ? "w-full" : ""}`}
    >
      {Icon && <Icon size={size === "sm" ? 13 : size === "lg" ? 18 : 15} />}
      {children}
    </button>
  );
}