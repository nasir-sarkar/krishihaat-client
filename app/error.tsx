"use client"

import Link from "next/link"
import { useEffect } from "react"
import { toast } from "sonner"

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
    useEffect(() => {
        toast.error("Something went wrong while loading this page", { id: "page-error" })
        console.error(error)
    }, [error])

    return (
        <main className="flex min-h-[70dvh] flex-col items-center justify-center px-4 text-center">
            <h1 className="page-title">This page did not load</h1>
            <p className="lead mt-2">The server may be busy or offline. Try again in a moment.</p>
            <div className="mt-6 flex gap-3">
                <button type="button" onClick={reset} className="btn btn-brand">Try again</button>
                <Link href="/" className="btn btn-outline">Back to Home</Link>
            </div>
        </main>
    )
}
