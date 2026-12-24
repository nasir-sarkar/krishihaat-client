import { CircleAlert, CircleCheck, CircleX } from "lucide-react"
import { cn } from "@/lib/utils"

const ICONS = {
    success: { icon: CircleCheck, color: "text-primary" },
    warning: { icon: CircleAlert, color: "text-mango" },
    error: { icon: CircleX, color: "text-destructive" },
}

export function PaymentResult({
    tone,
    title,
    message,
    children,
}: {
    tone: keyof typeof ICONS
    title: string
    message: string
    children: React.ReactNode
}) {
    const { icon: Icon, color } = ICONS[tone]
    return (
        <div className="container-page max-w-xl py-14">
            <div className="surface-card p-6 sm:p-8">
                <Icon aria-hidden className={cn("size-12", color)} />
                <h1 className="page-title mt-4">{title}</h1>
                <p className="mt-2 leading-relaxed text-muted-foreground">{message}</p>
                <div className="mt-6">{children}</div>
            </div>
        </div>
    )
}
