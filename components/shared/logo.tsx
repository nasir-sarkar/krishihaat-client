import Link from "next/link"
import { Sprout } from "lucide-react"
import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
    return (
        <Link href="/" aria-label="KrishiHaat home" className={cn("flex shrink-0 items-center gap-2.5", className)}>
            <span className="flex size-9 items-center justify-center rounded-md bg-mango text-[#1f2a12]">
                <Sprout aria-hidden className="size-5" />
            </span>
            <span className="font-heading text-xl font-bold tracking-tight">KrishiHaat</span>
        </Link>
    )
}
