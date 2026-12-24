import type { Metadata } from "next"
import Link from "next/link"
import { getSession } from "@/lib/core/server"
import { toUserRole } from "@/lib/types/users"
import { AssistantChat } from "./_components/assistant-chat"

export const metadata: Metadata = { title: "AI Assistant" }

export default async function AssistantPage() {
    const session = await getSession()

    return (
        <div className="container-page max-w-3xl py-10">
            <h1 className="page-title">Harvest Assistant</h1>
            <p className="lead mt-2">
                Tell it what you are looking for. It answers from the batches open on KrishiHaat today.
            </p>
            <div className="mt-7">
                {!session ? (
                    <div className="surface-card p-8">
                        <p className="font-semibold">Log in with a buyer account to use the assistant.</p>
                        <Link href="/login?redirect=/assistant" className="btn btn-brand mt-4">Login</Link>
                    </div>
                ) : toUserRole(session.user.role) !== "user" ? (
                    <div className="surface-card p-8">
                        <p className="font-semibold">The assistant is for buyer accounts.</p>
                        <p className="mt-1 text-muted-foreground">Your account manages harvests, so there is nothing to shop for here.</p>
                        <Link href="/dashboard" className="btn btn-brand mt-4">Go to my dashboard</Link>
                    </div>
                ) : (
                    <AssistantChat />
                )}
            </div>
        </div>
    )
}
