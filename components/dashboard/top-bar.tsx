"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Home, LogOut } from "lucide-react"
import { toast } from "sonner"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { ThemeToggle } from "@/components/shared/theme-toggle"
import { UserAvatar } from "@/components/shared/user-avatar"
import { signOut, useSession } from "@/lib/auth-client"
import { ROLE_META, type UserRole } from "@/lib/types/users"

export function TopBar({ role, user }: { role: UserRole; user: { name: string; image?: string | null } }) {
    const router = useRouter()
    const { data: session } = useSession()
    const current = session?.user ?? user

    const handleSignOut = async () => {
        const { error } = await signOut()
        if (error) {
            toast.error("Could not log out. Please try again.")
            return
        }
        toast.success("Logged out")
        router.push("/")
        router.refresh()
    }

    return (
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-border bg-background px-4 sm:px-6">
            <div className="flex items-center gap-2">
                <SidebarTrigger className="size-9" />
                <Link href="/" className="btn btn-outline btn-sm">
                    <Home aria-hidden className="size-4" />
                    <span className="hidden sm:inline">Home</span>
                </Link>
            </div>
            <div className="flex items-center gap-3">
                <ThemeToggle />
                <Link href="/dashboard/profile" className="flex min-w-0 items-center gap-2.5">
                    <UserAvatar src={current.image} name={current.name} />
                    <span className="block min-w-0 leading-tight">
                        <span className="block max-w-20 truncate font-semibold sm:max-w-40">{current.name}</span>
                        <span className="block text-sm text-muted-foreground">{ROLE_META[role].label}</span>
                    </span>
                </Link>
                <button type="button" onClick={handleSignOut} aria-label="Logout" title="Logout" className="flex size-10 items-center justify-center rounded-md border border-border text-muted-foreground hover:bg-muted hover:text-destructive">
                    <LogOut aria-hidden className="size-[18px]" />
                </button>
            </div>
        </header>
    )
}
