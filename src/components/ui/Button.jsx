export default function Button({
  children,
  className = "",
  type = "button",
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  ...props
}) {
  const baseClassName =
    "inline-flex items-center justify-center rounded-sm border font-medium uppercase tracking-[0.22em] transition duration-200 disabled:cursor-not-allowed disabled:opacity-60";
  const variantClassName = {
    primary:
      "border-black bg-black text-white hover:bg-white hover:text-black dark:border-white dark:bg-white dark:text-black dark:hover:bg-white dark:hover:text-black",
    outline:
      "border-black bg-transparent text-black hover:bg-black hover:text-white dark:border-white dark:bg-transparent dark:text-white dark:hover:bg-white dark:hover:text-black",
    ghost:
      "border-transparent bg-transparent text-[#6B6B6B] hover:border-black hover:text-black dark:text-[#CCCCCC] dark:hover:border-white dark:hover:text-white",
    danger:
      "border-black bg-black text-white hover:bg-white hover:text-black dark:border-white dark:bg-white dark:text-black dark:hover:bg-transparent dark:hover:text-white",
  }[variant];
  const sizeClassName = {
    sm: "px-4 py-2 text-[11px]",
    md: "px-5 py-2.5 text-[11px]",
    lg: "px-6 py-3 text-xs",
  }[size];

  return (
    <button
      type={type}
      className={`${baseClassName} ${variantClassName} ${sizeClassName} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? "Please wait..." : children}
    </button>
  );
}
