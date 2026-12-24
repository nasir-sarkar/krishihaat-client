import type { Metadata } from "next"
import Link from "next/link"
import { ShieldAlert } from "lucide-react"

export const metadata: Metadata = { title: "Forbidden" }

export default function UnauthorizedPage() {
    return (
        <main className="flex min-h-dvh flex-col items-center justify-center px-4 text-center">
            <ShieldAlert aria-hidden className="size-14 text-destructive" />
            <h1 className="page-title mt-4">Forbidden</h1>
            <p className="lead mt-2">Your account does not have access to that page.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/dashboard" className="btn btn-brand">Go to my dashboard</Link>
                <Link href="/" className="btn btn-outline">Back to Home</Link>
            </div>
        </main>
    )
}
