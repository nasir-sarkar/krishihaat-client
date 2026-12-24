"use client"

import { useState } from "react"
import Link from "next/link"
import { toast } from "sonner"
import { Field } from "@/components/shared/field"
import { useSession } from "@/lib/auth-client"
import { createOrder } from "@/lib/actions/orders"
import { BANGLADESHI_PHONE, DISTRICTS } from "@/lib/constants"
import { formatTaka, hasPassed } from "@/lib/formatters"
import { toUserRole } from "@/lib/types/users"
import type { Batch } from "@/lib/types/batches"

type FormErrors = Partial<Record<"phone" | "district" | "address" | "quantity", string>>

const closedReason = (batch: Batch) => {
    if (batch.status !== "open") return `This batch is ${batch.status} and no longer takes orders.`
    if (batch.availableKg === 0) return "Sold out. Every kilo in this batch is already booked."
    if (hasPassed(batch.harvestDate)) return "The harvest date has passed, so ordering is closed."
    if (batch.availableKg < batch.minOrderKg) return `Only ${batch.availableKg} kg is left, below the ${batch.minOrderKg} kg minimum order.`
    return null
}

export function OrderPanel({ batch }: { batch: Batch }) {
    const { data: session, isPending } = useSession()
    const [open, setOpen] = useState(false)

    const reason = closedReason(batch)

    if (reason) {
        return (
            <div>
                <button type="button" disabled className="btn btn-brand w-full">Pre-order Now</button>
                <p className="mt-2 text-sm font-medium text-destructive">{reason}</p>
            </div>
        )
    }

    if (isPending) {
        return <button type="button" disabled className="btn btn-brand w-full">Pre-order Now</button>
    }

    if (!session) {
        return (
            <div>
                <Link href={`/login?redirect=/batches/${batch._id}`} className="btn btn-brand w-full">Pre-order Now</Link>
                <p className="mt-2 text-sm text-muted-foreground">You will be asked to log in first.</p>
            </div>
        )
    }

    if (toUserRole(session.user.role) !== "user") {
        return (
            <div>
                <button type="button" disabled className="btn btn-brand w-full">Pre-order Now</button>
                <p className="mt-2 text-sm text-muted-foreground">Only buyers can place orders.</p>
            </div>
        )
    }

    if (!open) {
        return (
            <button type="button" onClick={() => setOpen(true)} className="btn btn-brand w-full">
                Pre-order Now
            </button>
        )
    }

    return <OrderForm batch={batch} user={session.user} onClose={() => setOpen(false)} />
}

function OrderForm({
    batch,
    user,
    onClose,
}: {
    batch: Batch
    user: { name: string; email: string; phone?: string | null; district?: string | null; address?: string | null }
    onClose: () => void
}) {
    const [phone, setPhone] = useState(user.phone ?? "")
    const [district, setDistrict] = useState(user.district ?? "")
    const [address, setAddress] = useState(user.address ?? "")
    const [quantity, setQuantity] = useState(String(batch.minOrderKg))
    const [errors, setErrors] = useState<FormErrors>({})
    const [submitting, setSubmitting] = useState(false)

    const kg = Number(quantity)
    const quantityError = !Number.isInteger(kg) || kg <= 0
        ? "Enter a whole number of kg"
        : kg < batch.minOrderKg
            ? `The minimum order is ${batch.minOrderKg} kg`
            : kg > batch.availableKg
                ? `Only ${batch.availableKg} kg is left`
                : undefined
    const total = quantityError ? null : kg * batch.pricePerKg + batch.deliveryCharge

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const nextErrors: FormErrors = {
            phone: BANGLADESHI_PHONE.test(phone.trim()) ? undefined : "Enter a mobile number like 01712345678",
            district: district ? undefined : "Choose a delivery district",
            address: address.trim() ? undefined : "Enter a delivery address",
            quantity: quantityError,
        }
        setErrors(nextErrors)
        if (Object.values(nextErrors).some(Boolean)) return

        setSubmitting(true)
        const result = await createOrder({
            batchId: batch._id,
            quantityKg: kg,
            buyerPhone: phone.trim(),
            deliveryDistrict: district,
            deliveryAddress: address.trim(),
        })
        if (!result.ok) {
            toast.error(result.message)
            setSubmitting(false)
            return
        }
        toast.success("Order created. Taking you to the payment page.")
        window.location.assign(result.data.gatewayUrl)
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <h2 className="text-xl font-bold">Your pre-order</h2>
            <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" htmlFor="buyerName">
                    <input id="buyerName" value={user.name} readOnly className="input" />
                </Field>
                <Field label="Email" htmlFor="buyerEmail">
                    <input id="buyerEmail" value={user.email} readOnly className="input" />
                </Field>
                <Field label="Phone" htmlFor="phone" error={errors.phone}>
                    <input id="phone" type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} aria-invalid={Boolean(errors.phone)} placeholder="01712345678" className="input" />
                </Field>
                <Field label="Delivery District" htmlFor="district" error={errors.district}>
                    <select id="district" value={district} onChange={(event) => setDistrict(event.target.value)} aria-invalid={Boolean(errors.district)} className="input">
                        <option value="">Select district</option>
                        {DISTRICTS.map((item) => (
                            <option key={item}>{item}</option>
                        ))}
                    </select>
                </Field>
            </div>
            <Field label="Delivery Address" htmlFor="address" error={errors.address}>
                <textarea id="address" value={address} onChange={(event) => setAddress(event.target.value)} aria-invalid={Boolean(errors.address)} placeholder="House, road, area" className="input" />
            </Field>
            <Field
                label="Quantity (kg)"
                htmlFor="quantity"
                error={quantity ? quantityError : errors.quantity}
                hint={`Between ${batch.minOrderKg} and ${batch.availableKg} kg`}
            >
                <input id="quantity" type="number" inputMode="numeric" min={batch.minOrderKg} max={batch.availableKg} step={1} value={quantity} onChange={(event) => setQuantity(event.target.value)} aria-invalid={Boolean(quantityError)} className="input" />
            </Field>

            <dl aria-live="polite" className="rounded-md bg-muted p-4 text-sm">
                <div className="flex justify-between gap-3">
                    <dt>{quantityError ? 0 : kg} kg × {formatTaka(batch.pricePerKg)}</dt>
                    <dd>{formatTaka(quantityError ? 0 : kg * batch.pricePerKg)}</dd>
                </div>
                <div className="mt-1.5 flex justify-between gap-3">
                    <dt>Delivery charge</dt>
                    <dd>{formatTaka(batch.deliveryCharge)}</dd>
                </div>
                <div className="mt-3 flex justify-between gap-3 border-t border-input pt-3 text-lg font-bold">
                    <dt>Total</dt>
                    <dd>{total === null ? "—" : formatTaka(total)}</dd>
                </div>
            </dl>

            <div className="flex flex-col gap-2 sm:flex-row-reverse">
                <button type="submit" disabled={submitting} className="btn btn-brand flex-1">
                    {submitting ? "Please wait" : "Pay with SSLCommerz"}
                </button>
                <button type="button" onClick={onClose} className="btn btn-outline">Close</button>
            </div>
        </form>
    )
}
