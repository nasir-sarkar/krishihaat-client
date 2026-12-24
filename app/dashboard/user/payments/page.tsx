import { PageContainer, PageHeader, TableCard } from "@/components/dashboard/page-shell"
import { EmptyState } from "@/components/shared/empty-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { getMyPayments } from "@/lib/api/orders"
import { formatDate, formatTaka } from "@/lib/formatters"

export default async function PaymentHistoryPage() {
    const payments = await getMyPayments()

    return (
        <PageContainer>
            <PageHeader title="Payment History" subtitle="Every transaction made from your account." />
            {payments.length === 0 ? (
                <EmptyState title="No payments yet" description="Payments appear here after you check out." />
            ) : (
                <TableCard>
                    <table className="data-table min-w-[760px]">
                        <thead>
                            <tr>
                                <th>Batch / crop</th>
                                <th>Amount</th>
                                <th>Transaction ID</th>
                                <th>Method</th>
                                <th>Status</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {payments.map((payment) => (
                                <tr key={payment._id}>
                                    <td>
                                        <p className="font-semibold">{payment.batchTitle ?? payment.cropName}</p>
                                        <p className="text-muted-foreground">{payment.cropName}</p>
                                    </td>
                                    <td className="whitespace-nowrap">{formatTaka(payment.amount)}</td>
                                    <td className="break-all">{payment.tranId}</td>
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
