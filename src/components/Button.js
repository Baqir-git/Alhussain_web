// Shared button so every CTA across the site (hero, forms, admin
// actions) shares the same variants instead of one-off Tailwind strings.

const VARIANTS = {
  primary:
    "bg-primary text-white hover:bg-primary-dark",
  outline:
    "border border-primary text-primary hover:bg-primary hover:text-white",
  danger:
    "bg-red-600 text-white hover:bg-red-700",
  ghost:
    "text-gray-700 hover:bg-gray-100",
};

export default function Button({
  children,
  variant = "primary",
  type = "button",
  disabled = false,
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
