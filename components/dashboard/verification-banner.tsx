import { Hourglass } from "lucide-react"

export function VerificationBanner() {
    return (
        <div role="status" className="mb-6 flex gap-3 rounded-lg border border-mango bg-mango/15 p-4">
            <Hourglass aria-hidden className="mt-0.5 size-5 shrink-0" />
            <p className="font-semibold">
                Your account is waiting for admin verification. You can create batches after you are verified.
            </p>
        </div>
    )
}
