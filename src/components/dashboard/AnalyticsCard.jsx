import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export default function AnalyticsCard({
  title, value, change, changeType, icon: Icon, accentColor = "#3b82f6",
}) {
  const isUp = changeType === "positive";

  return (
    <div
      className="bg-white rounded-xl border border-gray-100 shadow-card
                 hover:shadow-card-hover transition-shadow p-5 relative
                 overflow-hidden"
    >
      {/* Accent glow */}
      <div
        className="absolute top-0 right-0 w-20 h-20 rounded-bl-full opacity-10"
        style={{ background: accentColor }}
      />

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-semibold text-gray-400 uppercase
                         tracking-wide">
          {title}
        </span>
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: `${accentColor}18` }}
        >
          <Icon size={15} style={{ color: accentColor }} />
        </div>
      </div>

      {/* Value */}
      <p className="text-2xl font-extrabold text-gray-900 tracking-tight mb-2">
        {value}
      </p>

      {/* Change */}
      <span
        className={`inline-flex items-center gap-1 text-xs font-semibold
          px-2 py-0.5 rounded-full
          ${isUp ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}
      >
        {isUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
        {Math.abs(change)}% vs last month
      </span>
    </div>
  );
}