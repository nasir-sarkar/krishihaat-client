import type { Metadata } from "next"
import Link from "next/link"
import { SiteFooter } from "@/components/site-footer"
import { SiteNavbar } from "@/components/site-navbar"
import { FieldIllustration } from "@/components/shared/field-illustration"

export const metadata: Metadata = { title: "Page not found" }

export default function NotFound() {
    return (
        <div className="flex min-h-dvh flex-col">
            <SiteNavbar />
            <main className="container-page flex flex-1 flex-col items-center py-14 text-center">
                <FieldIllustration className="w-full max-w-lg" />
                <h1 className="page-title mt-6">404: Nothing grows here</h1>
                <p className="lead mt-2">This page does not exist, or the batch you were looking for has been removed.</p>
                <Link href="/" className="btn btn-brand mt-6">Back to Home</Link>
            </main>
            <SiteFooter />
        </div>
    )
}
