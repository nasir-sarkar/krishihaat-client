"use client"

import { useState } from "react"
import { ImagePlus, Upload, X } from "lucide-react"
import { toast } from "sonner"

export function ImageUpload({
    id,
    value,
    onChange,
    onUploadingChange,
}: {
    id: string
    value: string
    onChange: (url: string) => void
    onUploadingChange?: (uploading: boolean) => void
}) {
    const [uploading, setUploading] = useState(false)

    const toggleUploading = (next: boolean) => {
        setUploading(next)
        onUploadingChange?.(next)
    }

    const handleImageChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]
        event.target.value = ""
        if (!file) return

        const formData = new FormData()
        formData.append("image", file)

        toggleUploading(true)
        try {
            const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`, {
                method: "POST",
                body: formData,
            })
            const result = await res.json()
            if (!result.success) throw new Error("Upload failed")
            onChange(result.data.url)
        } catch {
            toast.error("Image upload failed. Please try again.")
        } finally {
            toggleUploading(false)
        }
    }

    return (
        <div className="flex items-center gap-3">
            <span className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-md border border-input bg-muted">
                {value ? (
                    <img src={value} alt="Selected image preview" className="size-full object-cover" />
                ) : (
                    <ImagePlus aria-hidden className="size-5 text-muted-foreground" />
                )}
            </span>
            <label className="btn btn-outline btn-sm cursor-pointer focus-within:outline-2 focus-within:outline-ring">
                <Upload aria-hidden className="size-4" />
                {uploading ? "Uploading" : value ? "Change image" : "Upload image"}
                <input id={id} type="file" accept="image/*" className="sr-only" disabled={uploading} onChange={handleImageChange} />
            </label>
            {value ? (
                <button type="button" onClick={() => onChange("")} aria-label="Remove image" className="rounded-md p-2 text-muted-foreground hover:text-destructive">
                    <X aria-hidden className="size-4" />
                </button>
            ) : null}
        </div>
    )
}
