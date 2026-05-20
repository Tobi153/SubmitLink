export default function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  fullWidth = false,
  disabled = false,
  className = "",
}) {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none";

  const variants = {
    primary:
      "bg-sapphire text-white hover:bg-sapphire-dark active:scale-[0.98] shadow-sm",
    secondary:
      "bg-sapphire-light text-sapphire hover:bg-ghost-white active:scale-[0.98]",
    outline:
      "border-2 border-border text-text-primary hover:border-sapphire hover:text-sapphire active:scale-[0.98] bg-card",
    danger:
      "bg-danger-light text-danger hover:bg-soft-blush active:scale-[0.98]",
    ghost:
      "text-text-secondary hover:text-text-primary hover:bg-ghost-white active:scale-[0.98]",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-5 py-3.5 text-sm",
    lg: "px-6 py-4 text-base",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${sizes[size]} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
    >
      {children}
    </button>
  );
}
