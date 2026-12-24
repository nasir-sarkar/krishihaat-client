"use client"

import { useEffect } from "react"
import { toast } from "sonner"
import { useSession } from "@/lib/auth-client"

export function LoginToast() {
    const { data: session } = useSession()

    useEffect(() => {
        if (!session || !sessionStorage.getItem("google-login")) return
        const timer = setTimeout(() => {
            sessionStorage.removeItem("google-login")
            toast.success("Logged in", { id: "google-login" })
        }, 300)
        return () => clearTimeout(timer)
    }, [session])

    return null
}
