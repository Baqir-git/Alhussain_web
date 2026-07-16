const COLORS = {
  available: "bg-green-100 text-green-700",
  sold: "bg-gray-200 text-gray-600",
  rented: "bg-amber-100 text-amber-700",
  default: "bg-primary/10 text-primary",
};

export default function Badge({ children, status = "default" }) {
  const colorClass = COLORS[status] || COLORS.default;
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-medium capitalize ${colorClass}`}
    >
      {children}
    </span>
  );
}
