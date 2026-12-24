import Link from "next/link"
import { cn } from "@/lib/utils"

export function Pagination({ page, totalPages, query }: { page: number; totalPages: number; query: string }) {
    if (totalPages <= 1) return null

    const hrefFor = (target: number) => {
        const params = new URLSearchParams(query)
        params.set("page", String(target))
        return `/batches?${params.toString()}`
    }

    return (
        <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {page > 1 ? (
                <Link href={hrefFor(page - 1)} className="btn btn-outline btn-sm">Previous</Link>
            ) : (
                <button type="button" disabled className="btn btn-outline btn-sm">Previous</button>
            )}
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
                <Link
                    key={number}
                    href={hrefFor(number)}
                    aria-current={number === page ? "page" : undefined}
                    className={cn("btn btn-sm w-9 px-0", number === page ? "btn-brand" : "btn-outline")}
                >
                    {number}
                </Link>
            ))}
            {page < totalPages ? (
                <Link href={hrefFor(page + 1)} className="btn btn-outline btn-sm">Next</Link>
            ) : (
                <button type="button" disabled className="btn btn-outline btn-sm">Next</button>
            )}
        </nav>
    )
}
