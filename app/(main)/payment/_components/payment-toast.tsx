"use client"

import { useEffect } from "react"
import { toast } from "sonner"

export function PaymentToast({ type, message, id }: { type: "success" | "warning" | "error"; message: string; id: string }) {
    useEffect(() => {
        const timer = setTimeout(() => toast[type](message, { id }), 0)
        return () => clearTimeout(timer)
    }, [type, message, id])
    return null
}
