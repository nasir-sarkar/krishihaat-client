import Link from "next/link"
import { Banknote, PackageCheck, ShoppingBag, Truck } from "lucide-react"
import { PageContainer, PageHeader, StatGrid, TableCard } from "@/components/dashboard/page-shell"
import { EmptyState } from "@/components/shared/empty-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { getMyOrders } from "@/lib/api/orders"
import { getBuyerStats } from "@/lib/api/stats"
import { formatDate, formatKg, formatTaka } from "@/lib/formatters"

export default async function UserOverviewPage() {
    const [stats, orders] = await Promise.all([getBuyerStats(), getMyOrders()])

    return (
        <PageContainer>
            <PageHeader
                title="Overview"
                subtitle="Your pre-orders at a glance."
                action={<Link href="/batches" className="btn btn-brand">Browse Harvests</Link>}
            />
            <StatGrid
                stats={[
                    { label: "Total Orders", value: String(stats.totalOrders), icon: ShoppingBag },
                    { label: "Active Orders", value: String(stats.activeOrders), note: "Confirmed and dispatched", icon: Truck },
                    { label: "Total Kg Purchased", value: formatKg(stats.totalKg), icon: PackageCheck },
                    { label: "Total Spent", value: formatTaka(stats.totalSpent), icon: Banknote },
                ]}
            />

            <h2 className="mt-8 mb-3 text-lg font-bold">Recent orders</h2>
            {orders.length === 0 ? (
                <EmptyState title="No orders yet" description="Your first pre-order will show up here." action={<Link href="/batches" className="btn btn-brand">Find a harvest</Link>} />
            ) : (
                <TableCard>
                    <table className="data-table min-w-[560px]">
                        <thead>
                            <tr>
                                <th>Batch</th>
                                <th>Ordered on</th>
                                <th>Amount</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.slice(0, 5).map((order) => (
                                <tr key={order._id}>
                                    <td className="font-semibold">{order.batchTitle}</td>
                                    <td className="whitespace-nowrap">{formatDate(order.createdAt)}</td>
                                    <td className="whitespace-nowrap">{formatTaka(order.totalAmount)}</td>
                                    <td><StatusBadge status={order.status} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </TableCard>
            )}
        </PageContainer>
    )
}
