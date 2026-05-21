import { Bell, ChevronDown, Menu } from "lucide-react";
import SearchBar from "../common/SearchBar";

export default function Header({ onMenuToggle }) {
  return (
    <header
      className="sticky top-0 z-10 flex items-center gap-4 px-6 py-3
                 bg-white border-b border-gray-100 shadow-sm"
    >
      <button
        onClick={onMenuToggle}
        className="text-gray-500 hover:text-gray-700 lg:hidden"
      >
        <Menu size={20} />
      </button>

      <SearchBar
        placeholder="Search titles, genres, people…"
        className="w-full max-w-sm"
      />

      <div className="ml-auto flex items-center gap-2">
        {/* Notification bell */}
        <button
          className="relative w-9 h-9 rounded-lg bg-gray-50 border
                     border-gray-200 flex items-center justify-center
                     text-gray-500 hover:bg-gray-100 transition"
        >
          <Bell size={16} />
          <span
            className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500
                       rounded-full border-2 border-white"
          />
        </button>

        {/* User pill */}
        <button
          className="flex items-center gap-2 bg-gray-50 border
                     border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-100
                     transition"
        >
          <div
            className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-400
                       to-pink-400 flex items-center justify-center
                       text-white text-[10px] font-bold"
          >
            SK
          </div>
          <span className="text-sm font-medium text-gray-700">Siddharth</span>
          <ChevronDown size={13} className="text-gray-400" />
        </button>
      </div>
    </header>
  );
}