import { useState } from "react";
import { Search, X } from "lucide-react";

export default function SearchBar({
  placeholder = "Search…",
  onSearch,
  className = "",
}) {
  const [value, setValue] = useState("");

  function handleChange(e) {
    setValue(e.target.value);
    onSearch?.(e.target.value);
  }

  function handleClear() {
    setValue("");
    onSearch?.("");
  }

  return (
    <div className={`relative flex items-center ${className}`}>
      <Search
        size={14}
        className="absolute left-3 text-gray-400 pointer-events-none"
      />
      <input
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full bg-gray-50 border border-gray-200 rounded-md
                   pl-9 pr-8 py-2 text-sm text-gray-700
                   focus:border-brand-400 focus:ring-2 focus:ring-brand-50
                   transition placeholder-gray-400"
      />
      {value && (
        <button
          onClick={handleClear}
          className="absolute right-3 text-gray-400 hover:text-gray-600"
        >
          <X size={13} />
        </button>
      )}
    </div>
  );
}