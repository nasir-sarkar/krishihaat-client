'use client'
import { useState } from "react"
import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export function ConfirmDialog({
    trigger,
    title,
    description,
    confirmLabel,
    danger = true,
    onConfirm,
}: {
    trigger: React.ReactElement
    title: string
    description: string
    confirmLabel: string
    danger?: boolean
    onConfirm: () => Promise<void>
}) {
    const [open, setOpen] = useState(false)
    const [pending, setPending] = useState(false)

    const handleConfirm = async () => {
        setPending(true)
        await onConfirm()
        setPending(false)
        setOpen(false)
    }

    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger render={trigger} />
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>{title}</AlertDialogTitle>
                    <AlertDialogDescription>{description}</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel variant="outline">Go back</AlertDialogCancel>
                    <button type="button" disabled={pending} onClick={handleConfirm} className={danger ? "btn btn-danger btn-sm" : "btn btn-brand btn-sm"}>
                        {pending ? "Please wait" : confirmLabel}
                    </button>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
