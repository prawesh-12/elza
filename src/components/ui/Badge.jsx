export default function Badge({ children, variant = "neutral", className = "" }) {
  const variantClassName = {
    neutral: "border-line bg-transparent text-[#6B6B6B] dark:border-[#2A2A2A] dark:text-[#CCCCCC]",
    primary: "border-black bg-transparent text-black dark:border-white dark:text-white",
    accent: "border-black bg-transparent text-black dark:border-white dark:text-white",
    danger: "border-black bg-transparent text-black dark:border-white dark:text-white",
  }[variant];

  return (
    <span
      className={`inline-flex items-center border px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] ${variantClassName} ${className}`}
    >
      {children}
    </span>
  );
}
