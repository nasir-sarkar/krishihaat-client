import Link from "next/link"
import { Banknote, PackageCheck, PackageOpen, ShoppingBag } from "lucide-react"
import { PageContainer, PageHeader, StatGrid, TableCard } from "@/components/dashboard/page-shell"
import { EmptyState } from "@/components/shared/empty-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { getBatchOrders } from "@/lib/api/batches"
import { formatDate, formatKg, formatTaka } from "@/lib/formatters"

export default async function BatchOrdersPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const { batch, orders, summary } = await getBatchOrders(id)

    return (
        <PageContainer>
            <PageHeader
                title={batch.title}
                subtitle={`${batch.cropName}, harvest ${formatDate(batch.harvestDate)}`}
                action={<Link href="/dashboard/operator/my-batches" className="btn btn-outline">Back to My Batches</Link>}
            />
            <StatGrid
                stats={[
                    { label: "Total Orders", value: String(summary.totalOrders), icon: ShoppingBag },
                    { label: "Total Kg Sold", value: formatKg(summary.totalKgSold), icon: PackageCheck },
                    { label: "Kg Left", value: formatKg(summary.kgLeft), icon: PackageOpen },
                    { label: "Revenue", value: formatTaka(summary.revenue), icon: Banknote },
                ]}
            />
            <h2 className="mt-8 mb-3 text-lg font-bold">Buyer list</h2>
            {orders.length === 0 ? (
                <EmptyState title="No paid orders yet" description="Buyers appear here once their payment is validated." />
            ) : (
                <TableCard>
                    <table className="data-table min-w-[900px]">
                        <thead>
                            <tr>
                                <th>Buyer</th>
                                <th>Phone</th>
                                <th>Delivery district and address</th>
                                <th>Kg</th>
                                <th>Amount</th>
                                <th>Order</th>
                                <th>Payment</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order) => (
                                <tr key={order._id}>
                                    <td className="font-semibold">{order.buyerName}</td>
                                    <td className="whitespace-nowrap">{order.buyerPhone}</td>
                                    <td>
                                        <p>{order.deliveryDistrict}</p>
                                        <p className="text-muted-foreground">{order.deliveryAddress}</p>
                                    </td>
                                    <td className="whitespace-nowrap">{formatKg(order.quantityKg)}</td>
                                    <td className="whitespace-nowrap">{formatTaka(order.totalAmount)}</td>
                                    <td><StatusBadge status={order.status} /></td>
                                    <td><StatusBadge status={order.paymentStatus} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </TableCard>
            )}
        </PageContainer>
    )
}
