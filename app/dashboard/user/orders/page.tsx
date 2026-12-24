import Link from "next/link"
import { FilterTabs, PageContainer, PageHeader, TableCard } from "@/components/dashboard/page-shell"
import { EmptyState } from "@/components/shared/empty-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { getMyOrders } from "@/lib/api/orders"
import { formatDate, formatKg, formatTaka } from "@/lib/formatters"
import { OrderActions } from "./_components/order-actions"

const FILTERS = [
    { value: "", label: "All" },
    { value: "confirmed", label: "Confirmed" },
    { value: "dispatched", label: "Dispatched" },
    { value: "delivered", label: "Delivered" },
    { value: "cancelled", label: "Cancelled" },
    { value: "failed", label: "Failed" },
]

export default async function MyOrdersPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
    const { status = "" } = await searchParams
    const orders = await getMyOrders(`status=${encodeURIComponent(status)}`)

    return (
        <PageContainer>
            <PageHeader title="My Orders" subtitle="Track every pre-order from payment to delivery." />
            <FilterTabs basePath="/dashboard/user/orders" param="status" active={status} options={FILTERS} />

            {orders.length === 0 ? (
                <EmptyState title="No orders here" description={status ? "You have no orders with this status." : "Your pre-orders will appear here."} action={<Link href="/batches" className="btn btn-brand">Browse Harvests</Link>} />
            ) : (
                <>
                    <div className="hidden xl:block">
                        <TableCard>
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Batch</th>
                                        <th>Kg</th>
                                        <th>Total</th>
                                        <th>Harvest date</th>
                                        <th>Order</th>
                                        <th>Payment</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map((order) => (
                                        <tr key={order._id}>
                                            <td>
                                                <div className="flex min-w-60 items-center gap-3">
                                                    <img src={order.image} alt="" className="size-12 shrink-0 rounded-md object-cover" />
                                                    <div>
                                                        <Link href={`/batches/${order.batchId}`} className="font-semibold hover:underline">{order.batchTitle}</Link>
                                                        <p className="text-muted-foreground">{order.farmName}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="whitespace-nowrap">{formatKg(order.quantityKg)}</td>
                                            <td className="font-semibold whitespace-nowrap">{formatTaka(order.totalAmount)}</td>
                                            <td className="whitespace-nowrap">{formatDate(order.harvestDate)}</td>
                                            <td><StatusBadge status={order.status} /></td>
                                            <td><StatusBadge status={order.paymentStatus} /></td>
                                            <td><OrderActions order={order} /></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </TableCard>
                    </div>

                    <ul className="grid gap-4 md:grid-cols-2 xl:hidden">
                        {orders.map((order) => (
                            <li key={order._id} className="surface-card flex flex-col gap-3 p-4">
                                <div className="flex gap-3">
                                    <img src={order.image} alt="" className="size-16 shrink-0 rounded-md object-cover" />
                                    <div className="min-w-0">
                                        <Link href={`/batches/${order.batchId}`} className="font-semibold hover:underline">{order.batchTitle}</Link>
                                        <p className="text-sm text-muted-foreground">{order.farmName}</p>
                                    </div>
                                </div>
                                <div className="flex justify-between gap-3 text-sm">
                                    <span>{formatKg(order.quantityKg)}</span>
                                    <span className="font-bold">{formatTaka(order.totalAmount)}</span>
                                </div>
                                <p className="text-sm text-muted-foreground">Harvest {formatDate(order.harvestDate)}</p>
                                <div className="flex gap-2">
                                    <StatusBadge status={order.status} />
                                    <StatusBadge status={order.paymentStatus} />
                                </div>
                                <OrderActions order={order} />
                            </li>
                        ))}
                    </ul>
                </>
            )}
        </PageContainer>
    )
}
