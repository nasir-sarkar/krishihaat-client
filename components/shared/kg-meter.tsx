import { formatKg } from "@/lib/formatters"
import { cn } from "@/lib/utils"

export function KgMeter({ available, total, className }: { available: number; total: number; className?: string }) {
    const sold = total - available
    const percent = Math.min(100, Math.round((sold / Math.max(total, 1)) * 100))

    return (
        <div className={className}>
            <div className="flex items-baseline justify-between gap-2 text-sm">
                <span className="font-semibold">{formatKg(available)} left</span>
                <span className="text-muted-foreground">of {formatKg(total)}</span>
            </div>
            <div
                role="progressbar"
                aria-label="Share of the harvest already sold"
                aria-valuenow={percent}
                aria-valuemin={0}
                aria-valuemax={100}
                className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted"
            >
                <div
                    className={cn("h-full rounded-full", available === 0 ? "bg-destructive" : "bg-mango")}
                    style={{ width: `${percent}%` }}
                />
            </div>
        </div>
    )
}
