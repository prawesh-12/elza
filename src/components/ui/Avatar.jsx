export default function Avatar({ name = "User", size = "md" }) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  const sizeClassName = {
    sm: "h-10 w-10 text-sm",
    md: "h-14 w-14 text-lg",
    lg: "h-20 w-20 text-2xl",
  }[size];

  return (
    <div
      className={`inline-flex items-center justify-center rounded-full border border-black bg-black font-serif font-bold text-white dark:border-white dark:bg-white dark:text-black ${sizeClassName}`}
    >
      {initials}
    </div>
  );
}
