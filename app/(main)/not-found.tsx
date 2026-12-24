import Link from "next/link"
import { FieldIllustration } from "@/components/shared/field-illustration"

export default function NotFound() {
    return (
        <div className="container-page flex flex-col items-center py-14 text-center">
            <FieldIllustration className="w-full max-w-lg" />
            <h1 className="page-title mt-6">404: Nothing grows here</h1>
            <p className="lead mt-2">This page does not exist, or the batch you were looking for has been removed.</p>
            <Link href="/" className="btn btn-brand mt-6">Back to Home</Link>
        </div>
    )
}
