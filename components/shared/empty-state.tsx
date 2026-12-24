import { Wheat } from "lucide-react"

export function EmptyState({
    title,
    description,
    action,
}: {
    title: string
    description: string
    action?: React.ReactNode
}) {
    return (
        <div className="flex flex-col items-center rounded-lg border border-dashed border-input px-6 py-14 text-center">
            <Wheat aria-hidden className="size-9 text-mango" />
            <h3 className="mt-4 text-lg font-bold">{title}</h3>
            <p className="mt-1.5 max-w-sm text-muted-foreground">{description}</p>
            {action ? <div className="mt-5">{action}</div> : null}
        </div>
    )
}
