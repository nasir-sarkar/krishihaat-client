import type { Metadata } from "next"
import Link from "next/link"
import { PaymentResult } from "../_components/payment-result"
import { PaymentToast } from "../_components/payment-toast"

export const metadata: Metadata = { title: "Payment failed" }

export default async function PaymentFailPage({ searchParams }: { searchParams: Promise<{ batch?: string; tran_id?: string }> }) {
    const { batch, tran_id: tranId } = await searchParams
    const batchHref = batch && /^[a-f\d]{24}$/i.test(batch) ? `/batches/${batch}` : "/batches"

    return (
        <PaymentResult tone="error" title="Payment failed" message="Nothing was charged. Your kilos were not reserved, so you can try again from the batch.">
            <PaymentToast type="error" message="Payment failed. Nothing was charged." id={tranId ?? "fail"} />
            <Link href={batchHref} className="btn btn-brand">Back to the batch</Link>
        </PaymentResult>
    )
}
