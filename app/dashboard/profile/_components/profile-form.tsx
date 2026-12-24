"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Field } from "@/components/shared/field"
import { ImageUpload } from "@/components/shared/image-upload"
import { UserAvatar } from "@/components/shared/user-avatar"
import { updateUser } from "@/lib/auth-client"
import { BANGLADESHI_PHONE, DISTRICTS } from "@/lib/constants"
import { ROLE_META, type UserRole } from "@/lib/types/users"

type ProfileData = {
    name: string
    image: string
    phone: string
    district: string
    address: string
    farmName: string
}

export function ProfileForm({ initial, email, role }: { initial: ProfileData; email: string; role: UserRole }) {
    const router = useRouter()
    const [values, setValues] = useState<ProfileData>(initial)
    const [errors, setErrors] = useState<Partial<ProfileData>>({})
    const [pending, setPending] = useState(false)
    const [uploading, setUploading] = useState(false)
    const isOperator = role === "operator"

    const setField = (field: keyof ProfileData, value: string) => {
        setValues((prev) => ({ ...prev, [field]: value }))
        setErrors((prev) => ({ ...prev, [field]: undefined }))
    }

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const next: Partial<ProfileData> = {}
        if (values.name.trim().length < 2) next.name = "Enter your full name"
        if (values.phone && !BANGLADESHI_PHONE.test(values.phone.trim())) next.phone = "Enter a mobile number like 01712345678"
        if (isOperator && !values.farmName.trim()) next.farmName = "Enter your farm or group name"
        setErrors(next)
        if (Object.keys(next).length) return

        setPending(true)
        const { error } = await updateUser({
            name: values.name.trim(),
            image: values.image || null,
            phone: values.phone.trim(),
            district: values.district,
            address: values.address.trim(),
            ...(isOperator ? { farmName: values.farmName.trim() } : {}),
        })
        setPending(false)
        if (error) {
            toast.error(error.message || "Could not save your profile")
            return
        }
        toast.success("Profile updated")
        router.refresh()
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="surface-card space-y-4 p-5 sm:p-6">
            <div className="flex items-center gap-4 border-b border-border pb-5">
                <UserAvatar src={values.image} name={values.name} className="size-20 text-2xl" />
                <div className="min-w-0">
                    <p className="truncate text-xl font-bold">{values.name}</p>
                    <p className="truncate text-muted-foreground">{email}</p>
                    <span className="mt-1 inline-block rounded bg-mango/25 px-2 py-0.5 text-xs font-semibold">{ROLE_META[role].label}</span>
                </div>
            </div>
            <Field label="Photo" htmlFor="photo">
                <ImageUpload id="photo" value={values.image} onChange={(url) => setField("image", url)} onUploadingChange={setUploading} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" htmlFor="name" error={errors.name}>
                    <input id="name" value={values.name} onChange={(event) => setField("name", event.target.value)} aria-invalid={Boolean(errors.name)} className="input" />
                </Field>
                <Field label="Phone" htmlFor="phone" error={errors.phone}>
                    <input id="phone" type="tel" value={values.phone} onChange={(event) => setField("phone", event.target.value)} aria-invalid={Boolean(errors.phone)} className="input" />
                </Field>
                <Field label="Email" htmlFor="email">
                    <input id="email" value={email} readOnly className="input" />
                </Field>
                <Field label="Role" htmlFor="role">
                    <input id="role" value={ROLE_META[role].label} readOnly className="input" />
                </Field>
                <Field label="District" htmlFor="district">
                    <select id="district" value={values.district} onChange={(event) => setField("district", event.target.value)} className="input">
                        <option value="">Select district</option>
                        {DISTRICTS.map((district) => (
                            <option key={district}>{district}</option>
                        ))}
                    </select>
                </Field>
                {isOperator ? (
                    <Field label="Farm Name" htmlFor="farmName" error={errors.farmName}>
                        <input id="farmName" value={values.farmName} onChange={(event) => setField("farmName", event.target.value)} aria-invalid={Boolean(errors.farmName)} className="input" />
                    </Field>
                ) : null}
            </div>
            <Field label={isOperator ? "Farm address" : "Delivery address"} htmlFor="address">
                <textarea id="address" value={values.address} onChange={(event) => setField("address", event.target.value)} className="input" />
            </Field>
            <button type="submit" disabled={pending || uploading} className="btn btn-brand w-full sm:w-auto">
                {pending ? "Saving" : "Save changes"}
            </button>
        </form>
    )
}
