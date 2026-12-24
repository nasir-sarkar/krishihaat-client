import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { AuthForm } from "@/components/auth-form"
import { getSession } from "@/lib/core/server"

export const metadata: Metadata = { title: "Register" }

export default async function RegisterPage() {
    const session = await getSession()
    if (session) redirect("/dashboard")

    return <AuthForm mode="register" redirectTo="/dashboard" />
}
