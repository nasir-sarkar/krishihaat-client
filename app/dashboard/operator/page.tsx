import Link from "next/link"
import { Banknote, Boxes, PackageCheck, Sprout } from "lucide-react"
import { PageContainer, PageHeader, StatGrid, TableCard } from "@/components/dashboard/page-shell"
import { VerificationBanner } from "@/components/dashboard/verification-banner"
import { EmptyState } from "@/components/shared/empty-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { getMyBatches } from "@/lib/api/batches"
import { getOperatorStats } from "@/lib/api/stats"
import { getSession } from "@/lib/core/server"
import { formatDate, formatKg, formatTaka } from "@/lib/formatters"

export default async function OperatorOverviewPage() {
    const [session, stats, batches] = await Promise.all([getSession(), getOperatorStats(), getMyBatches()])

    return (
        <PageContainer>
            <PageHeader title="Overview" subtitle={session?.user.farmName ?? "Your farm group"} />
            {session?.user.isVerified ? null : <VerificationBanner />}
            <StatGrid
                stats={[
                    { label: "Total Batches", value: String(stats.totalBatches), icon: Boxes },
                    { label: "Open Batches", value: String(stats.openBatches), icon: Sprout },
                    { label: "Total Kg Sold", value: formatKg(stats.totalKgSold), icon: PackageCheck },
                    { label: "Total Revenue", value: formatTaka(stats.totalRevenue), icon: Banknote },
                ]}
            />

            <h2 className="mt-8 mb-3 text-lg font-bold">Latest batches</h2>
            {batches.length === 0 ? (
                <EmptyState title="No batches yet" description="Post your first harvest to start taking orders." action={session?.user.isVerified ? <Link href="/dashboard/operator/add-batch" className="btn btn-brand">Add a Batch</Link> : undefined} />
            ) : (
                <TableCard>
                    <table className="data-table min-w-[560px]">
                        <thead>
                            <tr>
                                <th>Batch</th>
                                <th>Harvest date</th>
                                <th>Sold / total</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {batches.slice(0, 5).map((batch) => (
                                <tr key={batch._id}>
                                    <td>
                                        <Link href={`/dashboard/operator/my-batches/${batch._id}`} className="font-semibold hover:underline">{batch.title}</Link>
                                    </td>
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
