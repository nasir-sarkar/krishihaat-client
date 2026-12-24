import type { Metadata } from "next"
import Link from "next/link"
import { PaymentResult } from "../_components/payment-result"
import { PaymentToast } from "../_components/payment-toast"

export const metadata: Metadata = { title: "Payment cancelled" }

export default async function PaymentCancelPage({ searchParams }: { searchParams: Promise<{ batch?: string; tran_id?: string }> }) {
    const { batch, tran_id: tranId } = await searchParams
    const batchHref = batch && /^[a-f\d]{24}$/i.test(batch) ? `/batches/${batch}` : "/batches"

    return (
        <PaymentResult tone="warning" title="Payment cancelled" message="You left the payment page, so nothing was charged. The batch is still there if you want to try again.">
            <PaymentToast type="warning" message="Payment cancelled. Nothing was charged." id={tranId ?? "cancel"} />
            <Link href={batchHref} className="btn btn-brand">Back to the batch</Link>
        </PaymentResult>
    )
}
