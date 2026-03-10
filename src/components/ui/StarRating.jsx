import { Star } from "lucide-react";

export default function StarRating({ rating = 0 }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          size={16}
          className={
            index < Math.round(rating)
              ? "fill-star text-star"
              : "text-[#CFCFCF] dark:text-[#3B3B3B]"
          }
        />
      ))}
    </div>
  );
}
