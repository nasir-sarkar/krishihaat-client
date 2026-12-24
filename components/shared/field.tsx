import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export function Field({
    label,
    htmlFor,
    hint,
    error,
    className,
    children,
}: {
    label: string
    htmlFor: string
    hint?: string
    error?: string
    className?: string
    children: React.ReactNode
}) {
    return (
        <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
            <Label htmlFor={htmlFor} className="text-sm font-semibold">
                {label}
            </Label>
            {children}
            {error ? (
                <p role="alert" className="text-sm text-destructive">
                    {error}
                </p>
            ) : hint ? (
                <p className="text-sm text-muted-foreground">{hint}</p>
            ) : null}
        </div>
    )
}
