import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { AuthForm } from "@/components/auth-form"
import { getSession } from "@/lib/core/server"
import { safeRedirect } from "@/lib/formatters"

export const metadata: Metadata = { title: "Login" }

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ redirect?: string }> }) {
    const { redirect: target } = await searchParams
    const redirectTo = safeRedirect(target)
    const session = await getSession()
    if (session) redirect(redirectTo)

    return <AuthForm mode="login" redirectTo={redirectTo} />
}
