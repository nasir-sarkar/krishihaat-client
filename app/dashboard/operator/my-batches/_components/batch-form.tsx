"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Field } from "@/components/shared/field"
import { ImageUpload } from "@/components/shared/image-upload"
import { createBatch, updateBatch } from "@/lib/actions/batches"
import { DISTRICTS } from "@/lib/constants"
import { toDateInput, tomorrowInput } from "@/lib/formatters"
import type { Batch, BatchFormData } from "@/lib/types/batches"
import type { Crop } from "@/lib/types/crops"

type FormErrors = Partial<Record<keyof BatchFormData, string>>

const NUMBER_FIELDS: { name: "totalKg" | "pricePerKg" | "minOrderKg" | "deliveryCharge"; label: string; whole: boolean }[] = [
    { name: "totalKg", label: "Total Kg", whole: true },
    { name: "pricePerKg", label: "Price per Kg (BDT)", whole: false },
    { name: "minOrderKg", label: "Minimum Order (kg)", whole: true },
    { name: "deliveryCharge", label: "Delivery Charge (BDT)", whole: false },
]

const toFormData = (batch?: Batch): BatchFormData => ({
    cropId: batch?.cropId ?? "",
    title: batch?.title ?? "",
    description: batch?.description ?? "",
    image: batch?.image ?? "",
    district: batch?.district ?? "",
    harvestDate: batch ? toDateInput(batch.harvestDate) : "",
    totalKg: batch ? String(batch.totalKg) : "",
    pricePerKg: batch ? String(batch.pricePerKg) : "",
    minOrderKg: batch ? String(batch.minOrderKg) : "",
    deliveryCharge: batch ? String(batch.deliveryCharge) : "",
})

export function BatchForm({
    crops,
    operator,
    batch,
    onSaved,
}: {
    crops: Crop[]
    operator: { name: string; email: string; farmName: string }
    batch?: Batch
    onSaved?: () => void
}) {
    const router = useRouter()
    const [values, setValues] = useState<BatchFormData>(() => toFormData(batch))
    const [errors, setErrors] = useState<FormErrors>({})
    const [pending, setPending] = useState(false)
    const [uploading, setUploading] = useState(false)
    const sold = batch ? batch.totalKg - batch.availableKg : 0
    const cropMissing = batch && !crops.some((crop) => crop._id === batch.cropId)

    const setField = (field: keyof BatchFormData, value: string) => {
        setValues((prev) => ({ ...prev, [field]: value }))
        setErrors((prev) => ({ ...prev, [field]: undefined }))
    }

    const validate = () => {
        const next: FormErrors = {}
        if (!values.cropId) next.cropId = "Choose a crop"
        if (!values.title.trim()) next.title = "Give the batch a title"
        if (!values.description.trim()) next.description = "Describe the farm, quality and packing"
        if (!values.image) next.image = "Upload a batch image"
        if (!values.district) next.district = "Choose a district"
        const unchangedDate = batch && values.harvestDate === toDateInput(batch.harvestDate)
        if (!values.harvestDate) next.harvestDate = "Choose a harvest date"
        else if (!unchangedDate && values.harvestDate < tomorrowInput()) next.harvestDate = "Choose a future date"
        NUMBER_FIELDS.forEach(({ name, whole }) => {
            const value = Number(values[name])
            if (!(value > 0)) next[name] = "Enter a positive number"
            else if (whole && !Number.isInteger(value)) next[name] = "Enter a whole number"
        })
        if (!next.totalKg && Number(values.totalKg) < sold) next.totalKg = `${sold} kg is already sold`
        if (!next.minOrderKg && !next.totalKg && Number(values.minOrderKg) > Number(values.totalKg)) next.minOrderKg = "Cannot be more than total kg"
        setErrors(next)
        return Object.keys(next).length === 0
    }

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        if (!validate()) {
            toast.error("Check the highlighted fields")
            return
        }
        setPending(true)
        const result = batch ? await updateBatch(batch._id, values) : await createBatch(values)
        if (!result.ok) {
            toast.error(result.message)
            setPending(false)
            return
        }
        toast.success(batch ? "Batch updated" : "Batch created")
        if (batch) {
            onSaved?.()
            router.refresh()
        } else {
            router.push("/dashboard/operator/my-batches")
            router.refresh()
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
                <Field label="Operator" htmlFor="operatorName">
                    <input id="operatorName" value={operator.name} readOnly className="input" />
                </Field>
                <Field label="Email" htmlFor="operatorEmail">
                    <input id="operatorEmail" value={operator.email} readOnly className="input" />
                </Field>
                <Field label="Farm name" htmlFor="operatorFarm">
                    <input id="operatorFarm" value={operator.farmName} readOnly className="input" />
                </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Crop" htmlFor="cropId" error={errors.cropId}>
                    <select id="cropId" value={values.cropId} onChange={(event) => setField("cropId", event.target.value)} aria-invalid={Boolean(errors.cropId)} className="input">
                        <option value="">Select a crop</option>
                        {cropMissing ? <option value={batch.cropId}>{batch.cropName} (inactive)</option> : null}
                        {crops.map((crop) => (
                            <option key={crop._id} value={crop._id}>{crop.name}</option>
                        ))}
                    </select>
                </Field>
                <Field label="Title" htmlFor="title" error={errors.title}>
                    <input id="title" value={values.title} maxLength={120} onChange={(event) => setField("title", event.target.value)} aria-invalid={Boolean(errors.title)} placeholder="Rajshahi Himsagar Mango, early harvest" className="input" />
                </Field>
            </div>

            <Field label="Description" htmlFor="description" error={errors.description}>
                <textarea id="description" value={values.description} maxLength={1500} onChange={(event) => setField("description", event.target.value)} aria-invalid={Boolean(errors.description)} className="input" />
            </Field>

            <Field label="Image" htmlFor="batchImage" error={errors.image}>
                <ImageUpload id="batchImage" value={values.image} onChange={(url) => setField("image", url)} onUploadingChange={setUploading} />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
                <Field label="District" htmlFor="batchDistrict" error={errors.district}>
                    <select id="batchDistrict" value={values.district} onChange={(event) => setField("district", event.target.value)} aria-invalid={Boolean(errors.district)} className="input">
                        <option value="">Select district</option>
                        {DISTRICTS.map((district) => (
                            <option key={district}>{district}</option>
                        ))}
                    </select>
                </Field>
                <Field label="Harvest Date" htmlFor="harvestDate" error={errors.harvestDate}>
                    <input id="harvestDate" type="date" min={batch ? undefined : tomorrowInput()} value={values.harvestDate} onChange={(event) => setField("harvestDate", event.target.value)} aria-invalid={Boolean(errors.harvestDate)} className="input" />
                </Field>
                {NUMBER_FIELDS.map((field) => (
                    <Field key={field.name} label={field.label} htmlFor={field.name} error={errors[field.name]} hint={field.name === "totalKg" && sold ? `${sold} kg already sold` : undefined}>
                        <input id={field.name} type="number" min={field.name === "totalKg" && sold ? sold : 1} step={field.whole ? 1 : "any"} value={values[field.name]} onChange={(event) => setField(field.name, event.target.value)} aria-invalid={Boolean(errors[field.name])} className="input" />
                    </Field>
                ))}
            </div>

            <button type="submit" disabled={pending || uploading} className="btn btn-brand w-full sm:w-auto">
                {pending ? "Saving" : batch ? "Save changes" : "Create batch"}
            </button>
        </form>
    )
}
