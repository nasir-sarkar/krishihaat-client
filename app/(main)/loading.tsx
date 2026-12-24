import { CardGridSkeleton } from "@/components/shared/loading-blocks"
import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
    return (
        <div className="container-page py-10" role="status" aria-label="Loading">
            <Skeleton className="mb-3 h-10 w-72" />
            <Skeleton className="mb-8 h-5 w-96 max-w-full" />
            <CardGridSkeleton />
        </div>
    )
}
