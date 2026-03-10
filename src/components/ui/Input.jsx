export default function Input({
  label,
  error,
  icon: Icon,
  className = "",
  ...props
}) {
  return (
    <label className="block">
      {label ? (
        <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.24em] text-[#0A0A0A] dark:text-[#AAAAAA]">
          {label}
        </span>
      ) : null}
      <span
        className={`flex items-center gap-3 border bg-white px-4 py-3 transition focus-within:border-black dark:bg-[#1A1A1A] ${
          error
            ? "border-black dark:border-black"
            : "border-[#E0E0E0] dark:border-[#2A2A2A]"
        } ${className}`}
      >
        {Icon ? <Icon size={18} className="text-[#888888]" /> : null}
        <input
          className="w-full bg-transparent text-sm text-[#0A0A0A] outline-none placeholder:text-[#AAAAAA] dark:text-white dark:placeholder-[#555555]"
          {...props}
        />
      </span>
      {error ? (
        <span className="mt-2 block text-[11px] uppercase tracking-[0.2em] text-[#0A0A0A] dark:text-white">
          {error}
        </span>
      ) : null}
    </label>
  );
}
