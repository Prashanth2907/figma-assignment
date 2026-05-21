// Date — "21 May 2026"
export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });
}

// Currency — "₹4,999.00"
export function formatCurrency(amount, currency = "INR") {
  return new Intl.NumberFormat("en-IN", {
    style: "currency", currency, minimumFractionDigits: 2,
  }).format(amount);
}

// Compact number — "1.3M", "24.8K"
export function formatCompact(n) {
  return new Intl.NumberFormat("en-IN", {
    notation: "compact", maximumFractionDigits: 1,
  }).format(n);
}

// Duration in seconds → "42m 18s"
export function formatDuration(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}m ${String(s).padStart(2, "0")}s`;
}