"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Pencil, Plus, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { ConfirmDialog } from "@/app/components/ConfirmDialog"
import { PageHeader, TableCard } from "@/components/dashboard/page-shell"
import { EmptyState } from "@/components/shared/empty-state"
import { Field } from "@/components/shared/field"
import { ImageUpload } from "@/components/shared/image-upload"
import { StatusBadge } from "@/components/shared/status-badge"
import { Modal } from "@/components/ui/dialog"
import { createCrop, deleteCrop, updateCrop } from "@/lib/actions/crops"
import { CROP_CATEGORIES } from "@/lib/constants"
import type { Crop, CropFormData } from "@/lib/types/crops"

const EMPTY: CropFormData = { name: "", category: "", image: "", season: "", description: "" }

export function CropsManager({ crops }: { crops: Crop[] }) {
    const router = useRouter()
    const [open, setOpen] = useState(false)
    const [editing, setEditing] = useState<Crop | null>(null)

    const openForm = (crop: Crop | null) => {
        setEditing(crop)
        setOpen(true)
    }

    const report = (result: { ok: boolean; message?: string }, success: string) => {
        if (!result.ok) {
            toast.error(result.message)
            return
        }
        toast.success(success)
        router.refresh()
    }

    return (
        <>
            <PageHeader
                title="Manage Crops"
                subtitle="The master list that operators create batches from."
                action={
                    <button type="button" onClick={() => openForm(null)} className="btn btn-brand">
                        <Plus aria-hidden className="size-4" />
                        Add Crop
                    </button>
                }
            />
            {crops.length === 0 ? (
                <EmptyState title="No crops yet" description="Add the first crop so operators can post batches." />
            ) : (
                <TableCard>
                    <table className="data-table min-w-[760px]">
                        <thead>
                            <tr>
                                <th>Crop</th>
                                <th>Category</th>
                                <th>Season</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {crops.map((crop) => (
                                <tr key={crop._id}>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <img src={crop.image} alt="" className="size-12 shrink-0 rounded-md object-cover" />
                                            <span className="font-semibold">{crop.name}</span>
                                        </div>
                                    </td>
                                    <td>{crop.category}</td>
                                    <td>{crop.season}</td>
                                    <td><StatusBadge status={crop.isActive ? "active" : "inactive"} /></td>
                                    <td>
                                        <div className="flex items-center gap-2">
                                            <button type="button" onClick={() => openForm(crop)} aria-label={`Edit ${crop.name}`} className="btn btn-outline btn-sm w-9 px-0">
                                                <Pencil aria-hidden className="size-4" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={async () => report(await updateCrop(crop._id, { isActive: !crop.isActive }), crop.isActive ? "Crop deactivated" : "Crop activated")}
                                                className="btn btn-outline btn-sm w-24"
                                            >
                                                {crop.isActive ? "Deactivate" : "Activate"}
                                            </button>
                                            <ConfirmDialog
                                                trigger={
                                                    <button type="button" aria-label={`Delete ${crop.name}`} className="btn btn-outline btn-sm w-9 px-0 text-destructive">
                                                        <Trash2 aria-hidden className="size-4" />
                                                    </button>
                                                }
                                                title={`Delete ${crop.name}?`}
                                                description="A crop used by any batch cannot be deleted."
                                                confirmLabel="Delete"
                                                onConfirm={async () => report(await deleteCrop(crop._id), "Crop deleted")}
                                            />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </TableCard>
            )}

            <Modal open={open} onOpenChange={setOpen} title={editing ? "Edit crop" : "Add crop"}>
                <CropForm
                    key={editing?._id ?? "new"}
                    crop={editing}
                    onSaved={() => {
                        setOpen(false)
                        router.refresh()
                    }}
                />
            </Modal>
        </>
    )
}

function CropForm({ crop, onSaved }: { crop: Crop | null; onSaved: () => void }) {
    const [values, setValues] = useState<CropFormData>(
        crop ? { name: crop.name, category: crop.category, image: crop.image, season: crop.season, description: crop.description } : EMPTY,
    )
    const [errors, setErrors] = useState<Partial<CropFormData>>({})
    const [pending, setPending] = useState(false)
    const [uploading, setUploading] = useState(false)

    const setField = (field: keyof CropFormData, value: string) => {
        setValues((prev) => ({ ...prev, [field]: value }))
        setErrors((prev) => ({ ...prev, [field]: undefined }))
    }

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const next: Partial<CropFormData> = {}
        for (const key of Object.keys(EMPTY) as (keyof CropFormData)[]) {
            if (!values[key].trim()) next[key] = "This field is required"
        }
        setErrors(next)
        if (Object.keys(next).length) return

        setPending(true)
        const result = crop ? await updateCrop(crop._id, values) : await createCrop(values)
        setPending(false)
        if (!result.ok) {
            toast.error(result.message)
            return
        }
        toast.success(crop ? "Crop updated" : "Crop added")
        onSaved()
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" htmlFor="cropName" error={errors.name}>
                    <input id="cropName" value={values.name} onChange={(event) => setField("name", event.target.value)} aria-invalid={Boolean(errors.name)} placeholder="Himsagar Mango" className="input" />
                </Field>
                <Field label="Category" htmlFor="cropCategory" error={errors.category}>
                    <select id="cropCategory" value={values.category} onChange={(event) => setField("category", event.target.value)} aria-invalid={Boolean(errors.category)} className="input">
                        <option value="">Select category</option>
                        {CROP_CATEGORIES.map((category) => (
                            <option key={category}>{category}</option>
                        ))}
                    </select>
                </Field>
            </div>
            <Field label="Season" htmlFor="cropSeason" error={errors.season}>
                <input id="cropSeason" value={values.season} onChange={(event) => setField("season", event.target.value)} aria-invalid={Boolean(errors.season)} placeholder="May to July" className="input" />
            </Field>
            <Field label="Image" htmlFor="cropImage" error={errors.image}>
                <ImageUpload id="cropImage" value={values.image} onChange={(url) => setField("image", url)} onUploadingChange={setUploading} />
            </Field>
            <Field label="Short description" htmlFor="cropDescription" error={errors.description}>
                <textarea id="cropDescription" value={values.description} maxLength={300} onChange={(event) => setField("description", event.target.value)} aria-invalid={Boolean(errors.description)} className="input" />
            </Field>
            <button type="submit" disabled={pending || uploading} className="btn btn-brand w-full">
                {pending ? "Saving" : crop ? "Save changes" : "Add Crop"}
            </button>
        </form>
    )
}
