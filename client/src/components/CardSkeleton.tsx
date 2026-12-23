import { Skeleton } from "./ui/skeleton";

interface ShimmerProps {
  count: number;
}

const CardSkeleton = ({ count }: ShimmerProps) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div className="flex flex-col" key={index}>
          <Skeleton className="aspect-[4/3] w-full rounded-[1.9rem]" />
          <div className="mt-5 flex items-start justify-between gap-4">
            <Skeleton className="h-7 w-1/2" />
            <Skeleton className="h-6 w-20" />
          </div>
          <Skeleton className="mt-3 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-2/3" />
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-10 w-28 rounded-full" />
          </div>
        </div>
      ))}
    </>
  );
};

export default CardSkeleton;
