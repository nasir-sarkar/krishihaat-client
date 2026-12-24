import { cn } from "@/lib/utils"

export function UserAvatar({
    src,
    name,
    className,
}: {
    src?: string | null
    name?: string | null
    className?: string
}) {
    return (
        <span
            className={cn(
                "flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary text-sm font-semibold text-primary-foreground",
                className,
            )}
        >
            {src ? (
                <img src={src} alt="" referrerPolicy="no-referrer" className="size-full object-cover" />
            ) : (
                (name?.trim().charAt(0).toUpperCase() ?? "?")
            )}
        </span>
    )
}
