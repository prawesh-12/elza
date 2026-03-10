import Skeleton from "../ui/Skeleton";

export default function ProductSkeleton() {
  return (
    <div className="overflow-hidden border border-[#E8E8E8] bg-white p-3 dark:border-[#2A2A2A] dark:bg-[#141414]">
      <Skeleton className="h-48 w-full" />
      <div className="mt-3 space-y-3">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-8 w-full" />
      </div>
    </div>
  );
}
