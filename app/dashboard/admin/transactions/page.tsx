import { FilterTabs, PageContainer, PageHeader, TableCard } from "@/components/dashboard/page-shell"
import { EmptyState } from "@/components/shared/empty-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { getAdminPayments } from "@/lib/api/orders"
import { formatDate, formatTaka } from "@/lib/formatters"

const FILTERS = [
    { value: "", label: "All" },
    { value: "VALID", label: "Valid" },
    { value: "FAILED", label: "Failed" },
    { value: "CANCELLED", label: "Cancelled" },
]

export default async function TransactionsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
    const { status = "" } = await searchParams
    const { payments, totalRevenue } = await getAdminPayments(status)

    return (
        <PageContainer>
            <PageHeader title="Transactions" subtitle="Every payment record on the platform." />
            <div className="surface-card mb-5 inline-block border-l-4 border-l-primary px-5 py-3">
                <p className="text-sm font-semibold text-muted-foreground">Total valid revenue</p>
                <p className="font-heading text-3xl font-bold">{formatTaka(totalRevenue)}</p>
            </div>
            <FilterTabs basePath="/dashboard/admin/transactions" param="status" active={status} options={FILTERS} />
            {payments.length === 0 ? (
                <EmptyState title="No transactions" description="No payment record matches this filter." />
            ) : (
                <TableCard>
                    <table className="data-table min-w-[1000px]">
                        <thead>
                            <tr>
                                <th>Transaction ID</th>
                                <th>Buyer</th>
                                <th>Operator</th>
                                <th>Crop</th>
                                <th>Amount</th>
                                <th>Method</th>
                                <th>Status</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {payments.map((payment) => (
                                <tr key={payment._id}>
                                    <td className="break-all">{payment.tranId}</td>
                                    <td>{payment.buyerEmail}</td>
                                    <td>{payment.operatorEmail}</td>
                                    <td>{payment.cropName}</td>
                                    <td className="whitespace-nowrap">{formatTaka(payment.amount)}</td>
                                    <td>{payment.cardType ?? "Not recorded"}</td>
                                    <td><StatusBadge status={payment.status} /></td>
                                    <td className="whitespace-nowrap">{formatDate(payment.createdAt)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </TableCard>
            )}
        </PageContainer>
    )
}
