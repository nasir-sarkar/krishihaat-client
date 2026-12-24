import { cn } from "@/lib/utils"

const tones = {
    neutral: "bg-stone-500/12 text-stone-700 dark:text-stone-300",
    teal: "bg-sky-600/12 text-sky-800 dark:text-sky-300",
    amber: "bg-amber-500/18 text-amber-800 dark:text-amber-300",
    green: "bg-emerald-600/14 text-emerald-800 dark:text-emerald-300",
    red: "bg-red-600/12 text-red-700 dark:text-red-300",
    violet: "bg-violet-600/12 text-violet-800 dark:text-violet-300",
    orange: "bg-orange-500/16 text-orange-800 dark:text-orange-300",
}

const STATUS_META: Record<string, { label: string; tone: keyof typeof tones }> = {
    pending: { label: "Pending", tone: "neutral" },
    open: { label: "Open", tone: "teal" },
    confirmed: { label: "Confirmed", tone: "teal" },
    dispatched: { label: "Dispatched", tone: "amber" },
    delivered: { label: "Delivered", tone: "green" },
    failed: { label: "Failed", tone: "red" },
    cancelled: { label: "Cancelled", tone: "violet" },
    unpaid: { label: "Unpaid", tone: "neutral" },
    paid: { label: "Paid", tone: "green" },
    refund_pending: { label: "Refund Pending", tone: "orange" },
    VALID: { label: "Valid", tone: "green" },
    FAILED: { label: "Failed", tone: "red" },
    CANCELLED: { label: "Cancelled", tone: "violet" },
    active: { label: "Active", tone: "green" },
    inactive: { label: "Inactive", tone: "neutral" },
    verified: { label: "Verified", tone: "green" },
    waiting: { label: "Waiting", tone: "amber" },
    soldout: { label: "Sold Out", tone: "red" },
}

export function StatusBadge({ status, className }: { status: string; className?: string }) {
    const meta = STATUS_META[status] ?? { label: status, tone: "neutral" as const }
    return (
        <span
            className={cn(
                "inline-flex items-center rounded px-2 py-0.5 text-xs font-semibold whitespace-nowrap",
                tones[meta.tone],
                className,
            )}
        >
            {meta.label}
        </span>
    )
}
