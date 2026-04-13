import { Skeleton } from "@/components/ui/skeleton";

export default function PaymentGatedLoading() {
  return (
    <div className="flex flex-col gap-4 px-4 lg:px-6 py-4">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-[200px] rounded-xl" />
    </div>
  );
}
