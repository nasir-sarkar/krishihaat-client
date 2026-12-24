"use client"

import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { ConfirmDialog } from "@/app/components/ConfirmDialog"
import { verifyOperator } from "@/lib/actions/users"

export function VerifyButton({ userId, name, verified }: { userId: string; name: string; verified: boolean }) {
    const router = useRouter()

    const handleChange = async () => {
        const result = await verifyOperator(userId, !verified)
        if (!result.ok) {
            toast.error(result.message)
            return
        }
        toast.success(verified ? `${name} is no longer verified` : `${name} is now verified`)
        router.refresh()
    }

    if (verified) {
        return (
            <ConfirmDialog
                trigger={<button type="button" className="btn btn-outline btn-sm w-24">Unverify</button>}
                title={`Unverify ${name}?`}
                description="This operator will not be able to create or change batches until verified again."
                confirmLabel="Unverify"
                onConfirm={handleChange}
            />
        )
    }

    return (
        <button type="button" onClick={handleChange} className="btn btn-brand btn-sm w-24">
            Verify
        </button>
    )
}
