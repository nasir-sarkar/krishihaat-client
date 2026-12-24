import { Skeleton } from "@/components/ui/skeleton"

export function CardGridSkeleton({ count = 6 }: { count?: number }) {
    return (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: count }, (_, index) => (
                <div key={index} className="surface-card overflow-hidden">
                    <Skeleton className="aspect-[4/3] w-full rounded-none" />
                    <div className="space-y-3 p-4">
                        <Skeleton className="h-5 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-2 w-full" />
                        <Skeleton className="h-11 w-full" />
                    </div>
                </div>
            ))}
        </div>
    )
}

export function TableSkeleton() {
    return (
        <div className="space-y-6">
            <Skeleton className="h-9 w-56" />
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {Array.from({ length: 4 }, (_, index) => (
                    <Skeleton key={index} className="h-24" />
                ))}
            </div>
            <Skeleton className="h-72 w-full" />
        </div>
    )
}
