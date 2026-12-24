import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
    return (
        <div className="container-page grid gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_400px]" role="status" aria-label="Loading">
            <div className="space-y-4">
                <Skeleton className="aspect-[16/10] w-full" />
                <Skeleton className="h-10 w-3/4" />
                <Skeleton className="h-24 w-full" />
            </div>
            <Skeleton className="h-64 w-full" />
        </div>
    )
}
