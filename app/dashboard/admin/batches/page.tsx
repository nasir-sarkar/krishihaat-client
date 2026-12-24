import Link from "next/link"
import { FilterTabs, PageContainer, PageHeader, TableCard } from "@/components/dashboard/page-shell"
import { EmptyState } from "@/components/shared/empty-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { getAdminBatches } from "@/lib/api/batches"
import { formatDate, formatKg } from "@/lib/formatters"

const FILTERS = [
    { value: "", label: "All" },
    { value: "open", label: "Open" },
    { value: "dispatched", label: "Dispatched" },
    { value: "delivered", label: "Delivered" },
    { value: "cancelled", label: "Cancelled" },
]

export default async function AdminBatchesPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
    const { status = "" } = await searchParams
    const batches = await getAdminBatches(status)

    return (
        <PageContainer>
            <PageHeader title="All Batches" subtitle="A read-only view of every batch on the platform." />
            <FilterTabs basePath="/dashboard/admin/batches" param="status" active={status} options={FILTERS} />
            {batches.length === 0 ? (
                <EmptyState title="No batches here" description="No batch has this status." />
            ) : (
                <TableCard>
                    <table className="data-table min-w-[840px]">
                        <thead>
                            <tr>
                                <th>Batch</th>
                                <th>Operator</th>
                                <th>Crop</th>
                                <th>Harvest date</th>
                                <th>Sold / total</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {batches.map((batch) => (
                                <tr key={batch._id}>
                                    <td>
                                        <Link href={`/batches/${batch._id}`} className="font-semibold hover:underline">{batch.title}</Link>
                                    </td>
                                    <td>
                                        <p>{batch.operatorName}</p>
                                        <p className="text-muted-foreground">{batch.farmName}</p>
                                    </td>
                                    <td>{batch.cropName}</td>
                                    <td className="whitespace-nowrap">{formatDate(batch.harvestDate)}</td>
                                    <td className="whitespace-nowrap">{batch.totalKg - batch.availableKg} / {formatKg(batch.totalKg)}</td>
                                    <td><StatusBadge status={batch.status} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </TableCard>
            )}
        </PageContainer>
    )
}
