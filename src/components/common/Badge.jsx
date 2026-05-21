export default function Badge({
  children,
  color = "blue",   // blue | green | red | yellow | purple | gray
}) {
  const colors = {
    blue:   "bg-blue-50   text-blue-700   border-blue-100",
    green:  "bg-green-50  text-green-700  border-green-100",
    red:    "bg-red-50    text-red-700    border-red-100",
    yellow: "bg-yellow-50 text-yellow-700 border-yellow-100",
    purple: "bg-purple-50 text-purple-700 border-purple-100",
    gray:   "bg-gray-100  text-gray-600   border-gray-200",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full
        text-xs font-semibold border ${colors[color]}`}
    >
      {children}
    </span>
  );
}