export default function Spinner({ className = "h-10 w-10" }) {
  return (
    <div
      className={`${className} animate-spin rounded-full border-4 border-[#E0E0E0] border-t-black dark:border-[#2A2A2A] dark:border-t-white`}
    />
  );
}
