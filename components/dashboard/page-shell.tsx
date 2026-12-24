import type { LucideIcon } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

export function PageContainer({ children, className }: { children: React.ReactNode; className?: string }) {
    return <div className={cn("w-full px-4 py-6 sm:px-6 lg:px-8", className)}>{children}</div>
}

export function PageHeader({
    title,
    subtitle,
    action,
}: {
    title: string
    subtitle?: string
    action?: React.ReactNode
}) {
    return (
        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
                <h1 className="section-title">{title}</h1>
                {subtitle ? <p className="mt-1 text-muted-foreground">{subtitle}</p> : null}
            </div>
            {action}
        </header>
    )
}

export function StatGrid({ stats }: { stats: { label: string; value: string; note?: string; icon: LucideIcon }[] }) {
    return (
        <dl className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
                <div key={stat.label} className="surface-card p-4 sm:p-5">
                    <dt className="flex items-center justify-between gap-2 text-sm font-semibold text-muted-foreground">
                        {stat.label}
                        <stat.icon aria-hidden className="size-5 shrink-0 text-primary" />
                    </dt>
                    <dd className="mt-2 font-heading text-2xl font-bold break-words sm:text-3xl">{stat.value}</dd>
                    {stat.note ? <dd className="mt-1 text-sm text-muted-foreground">{stat.note}</dd> : null}
                </div>
            ))}
        </dl>
    )
}

export function FilterTabs({
    basePath,
    param,
    active,
    options,
}: {
    basePath: string
    param: string
    active: string
    options: { value: string; label: string }[]
}) {
    return (
        <nav aria-label="Filter" className="mb-4 flex flex-wrap gap-2">
            {options.map((option) => (
                <Link
                    key={option.value}
                    href={option.value ? `${basePath}?${param}=${option.value}` : basePath}
                    aria-current={active === option.value ? "page" : undefined}
                    className={cn("btn btn-sm", active === option.value ? "btn-brand" : "btn-outline")}
                >
                    {option.label}
                </Link>
            ))}
        </nav>
    )
}

export function TableCard({ children }: { children: React.ReactNode }) {
    return (
        <section className="surface-card overflow-hidden">
            <div className="overflow-x-auto">{children}</div>
        </section>
    )
}
