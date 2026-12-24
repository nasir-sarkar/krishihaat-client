import { TableSkeleton } from "@/components/shared/loading-blocks"

export default function Loading() {
    return (
        <div className="p-6 lg:p-8" role="status" aria-label="Loading">
            <TableSkeleton />
        </div>
    )
}
