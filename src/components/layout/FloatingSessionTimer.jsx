import { Clock } from "lucide-react";
import { useSession } from "../../hooks/useSession";

export default function FloatingSessionTimer() {
  const { formattedTime, secondsLeft } = useSession();
  const warningClassName =
    secondsLeft < 60 ? "border-red-500 text-red-400" : "border-[#333] text-white";

  return (
    <div
      className={`fixed right-4 top-4 z-[9999] flex items-center gap-2 border bg-black px-3 py-1.5 font-mono text-xs dark:bg-white dark:text-black dark:border-[#CCCCCC] ${warningClassName}`}
    >
      <Clock className="h-3.5 w-3.5" />
      <span>{formattedTime}</span>
    </div>
  );
}
