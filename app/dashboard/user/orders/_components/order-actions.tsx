"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Download, Star } from "lucide-react"
import { toast } from "sonner"
import { Modal } from "@/components/ui/dialog"
import { Field } from "@/components/shared/field"
import { reviewOrder } from "@/lib/actions/orders"
import { cn } from "@/lib/utils"
import type { Order } from "@/lib/types/orders"

export function OrderActions({ order }: { order: Order }) {
    const router = useRouter()
    const [open, setOpen] = useState(false)
    const [rating, setRating] = useState(0)
    const [review, setReview] = useState("")
    const [pending, setPending] = useState(false)

    const handleInvoice = async () => {
        try {
            const { downloadInvoice } = await import("@/lib/invoice")
            downloadInvoice(order)
            toast.success("Invoice downloaded")
        } catch {
            toast.error("Could not create the invoice")
        }
    }

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        if (!rating || !review.trim()) {
            toast.error("Choose a star rating and write a short review")
            return
        }
        setPending(true)
        const result = await reviewOrder(order._id, { rating, review: review.trim() })
        setPending(false)
        if (!result.ok) {
            toast.error(result.message)
            return
        }
        toast.success("Review saved")
        setOpen(false)
        router.refresh()
    }

    const canReview = order.status === "delivered" && !order.rating

    return (
        <div className="flex flex-wrap items-center gap-2">
            {order.paymentStatus !== "unpaid" ? (
                <button type="button" onClick={handleInvoice} className="btn btn-outline btn-sm">
                    <Download aria-hidden className="size-4" />
                    Invoice
                </button>
            ) : null}
            {canReview ? (
                <button type="button" onClick={() => setOpen(true)} className="btn btn-brand btn-sm">
                    Review
                </button>
            ) : null}
            {order.rating ? (
                <span className="flex items-center gap-1 text-sm font-semibold">
                    <Star aria-hidden className="size-4 fill-mango text-mango" />
                    {order.rating}/5
                </span>
            ) : null}

            <Modal open={open} onOpenChange={setOpen} title="Rate this batch" description={order.batchTitle}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div role="radiogroup" aria-label="Rating" className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((value) => (
                            <button key={value} type="button" role="radio" aria-checked={rating === value} aria-label={`${value} stars`} onClick={() => setRating(value)} className="rounded p-1">
                                <Star aria-hidden className={cn("size-8", value <= rating ? "fill-mango text-mango" : "text-input")} />
                            </button>
                        ))}
                    </div>
                    <Field label="Your review" htmlFor={`review-${order._id}`} hint={`${review.length}/300`}>
                        <textarea id={`review-${order._id}`} value={review} maxLength={300} onChange={(event) => setReview(event.target.value)} className="input" />
                    </Field>
                    <button type="submit" disabled={pending} className="btn btn-brand w-full">
                        {pending ? "Saving" : "Save review"}
                    </button>
                </form>
            </Modal>
        </div>
    )
}
