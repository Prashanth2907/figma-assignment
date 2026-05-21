import { useState } from "react";
import {
  LayoutDashboard, BarChart2, Users, Settings,
  TrendingUp, BookmarkPlus, ChevronDown, Play,
} from "lucide-react";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard",  icon: LayoutDashboard },
  { id: "analytics", label: "Analytics",  icon: BarChart2 },
  { id: "audience",  label: "Audience",   icon: Users },
  { id: "trending",  label: "Trending",   icon: TrendingUp, badge: 5 },
  { id: "watchlist", label: "Watchlist",  icon: BookmarkPlus },
];

export default function Sidebar({ activeNav, onNavChange }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`flex flex-col bg-white border-r border-gray-100
        transition-all duration-200 h-screen sticky top-0 flex-shrink-0
        ${collapsed ? "w-16" : "w-56"}`}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 py-5 border-b border-gray-100">
        <div className="w-7 h-7 bg-brand-600 rounded-lg flex items-center
                        justify-center flex-shrink-0">
          <Play size={12} fill="white" color="white" />
        </div>
        {!collapsed && (
          <span className="font-extrabold text-base text-gray-900
                           tracking-tight">
            Reelax
          </span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 flex flex-col gap-1">
        {!collapsed && (
          <p className="text-[10px] font-bold text-gray-400 uppercase
                        tracking-widest px-3 mb-2">
            Main
          </p>
        )}

        {NAV_ITEMS.map(({ id, label, icon: Icon, badge }) => {
          const active = activeNav === id;
          return (
            <button
              key={id}
              onClick={() => onNavChange(id)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg
                text-sm font-medium w-full transition-all duration-150
                ${active
                  ? "bg-brand-600 text-white"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"}`}
            >
              <Icon size={16} className="flex-shrink-0" />
              {!collapsed && (
                <>
                  <span className="flex-1 text-left">{label}</span>
                  {badge && (
                    <span className="bg-red-500 text-white text-[10px]
                                     font-bold px-1.5 py-0.5 rounded-full">
                      {badge}
                    </span>
                  )}
                </>
              )}
            </button>
          );
        })}

        {!collapsed && (
          <p className="text-[10px] font-bold text-gray-400 uppercase
                        tracking-widest px-3 mt-4 mb-2">
            Settings
          </p>
        )}
        <button
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg
            text-sm font-medium text-gray-500 hover:bg-gray-50
            hover:text-gray-800 w-full"
        >
          <Settings size={16} />
          {!collapsed && <span>Settings</span>}
        </button>
      </nav>

      {/* User */}
      {!collapsed && (
        <div className="px-3 py-4 border-t border-gray-100">
          <div className="flex items-center gap-2.5 p-2.5 rounded-lg
                          hover:bg-gray-50 cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br
                            from-purple-400 to-pink-400 flex items-center
                            justify-center text-white text-xs font-bold
                            flex-shrink-0">
              SK
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">
                Siddharth K.
              </p>
              <p className="text-xs text-gray-400">Admin</p>
            </div>
            <ChevronDown size={13} className="text-gray-400 flex-shrink-0" />
          </div>
        </div>
      )}

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(v => !v)}
        className="text-xs text-gray-400 hover:text-gray-600 py-2
                   border-t border-gray-100 text-center transition"
      >
        {collapsed ? "→" : "← Collapse"}
      </button>
    </aside>
  );
}