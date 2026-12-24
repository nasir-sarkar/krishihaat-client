import type { Metadata } from "next"
import Link from "next/link"
import { getMyOrders } from "@/lib/api/orders"
import { formatKg, formatTaka } from "@/lib/formatters"
import { PaymentResult } from "../_components/payment-result"
import { PaymentToast } from "../_components/payment-toast"

export const metadata: Metadata = { title: "Payment" }

export default async function PaymentSuccessPage({ searchParams }: { searchParams: Promise<{ tran_id?: string }> }) {
    const { tran_id: tranId } = await searchParams
    const [order] = tranId ? await getMyOrders(`tranId=${encodeURIComponent(tranId)}`) : []

    if (!order || order.paymentStatus === "unpaid") {
        return (
            <PaymentResult tone="warning" title="We could not find a paid order" message="Check My Orders for the latest status of your purchase.">
                <Link href="/dashboard/user/orders" className="btn btn-brand">My Orders</Link>
            </PaymentResult>
        )
    }

    const refund = order.paymentStatus === "refund_pending"
    const rows = [
        { label: "Batch", value: order.batchTitle },
        { label: "Quantity", value: formatKg(order.quantityKg) },
        { label: "Amount paid", value: formatTaka(order.totalAmount) },
        { label: "Transaction ID", value: order.tranId },
    ]

    return (
        <PaymentResult
            tone={refund ? "warning" : "success"}
            title={refund ? "Sold out, refund pending" : "Payment successful"}
            message={
                refund
                    ? "Your payment went through, but the kilos were no longer available when it arrived. The order is cancelled and your money is marked for refund."
                    : "Your order is confirmed and your kilos are reserved. We will update the status when the harvest is dispatched."
            }
        >
            <PaymentToast type={refund ? "warning" : "success"} message={refund ? "Refund pending for this order" : "Payment received"} id={order.tranId} />
            <dl className="divide-y divide-border border-y border-border">
                {rows.map((row) => (
                    <div key={row.label} className="flex justify-between gap-4 py-3">
                        <dt className="text-muted-foreground">{row.label}</dt>
                        <dd className="text-right font-semibold break-all">{row.value}</dd>
                    </div>
                ))}
            </dl>
            <Link href="/dashboard/user/orders" className="btn btn-brand mt-6 w-full">My Orders</Link>
        </PaymentResult>
    )
}
