import type { Metadata } from "next"
import Link from "next/link"
import { EmptyState } from "@/components/shared/empty-state"
import BatchCard from "@/app/components/BatchCard"
import { getBatches } from "@/lib/api/batches"
import { BatchFilters } from "./_components/batch-filters"
import { Pagination } from "./_components/pagination"

export const metadata: Metadata = { title: "Harvest Batches" }

export default async function BatchesPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const search = await searchParams
    const urlSearch = new URLSearchParams(search as Record<string, string>)
    urlSearch.set("limit", "9")
    const query = urlSearch.toString()
    const { batches, total, page, totalPages } = await getBatches(query)
    urlSearch.delete("limit")

    return (
        <div className="container-page py-10">
            <h1 className="page-title">Harvest Batches</h1>
            <p className="lead mt-2">Book your kilos before the harvest date. Orders close on that day.</p>

            <div className="mt-7">
                <BatchFilters />
            </div>

            <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
                {total} {total === 1 ? "batch" : "batches"} found
            </p>

            <div className="mt-3">
                {batches.length === 0 ? (
                    <EmptyState
                        title="Nothing matches that search"
                        description="Try another crop name, or clear the filters to see every open batch."
                        action={<Link href="/batches" className="btn btn-brand">Show all batches</Link>}
                    />
                ) : (
                    <div className="grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {batches.map((batch, index) => (
                            <BatchCard key={batch._id} batch={batch} index={index} />
                        ))}
                    </div>
                )}
            </div>

            <Pagination page={page} totalPages={totalPages} query={urlSearch.toString()} />
        </div>
    )
}
