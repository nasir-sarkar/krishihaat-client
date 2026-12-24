"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { LayoutDashboard, LogOut, Menu, X } from "lucide-react"
import { toast } from "sonner"

import { cn } from "@/lib/utils"
import { Logo } from "@/components/shared/logo"
import { ThemeToggle } from "@/components/shared/theme-toggle"
import { UserAvatar } from "@/components/shared/user-avatar"
import { useSession, signOut } from "@/lib/auth-client"
import { ROLE_META, toUserRole } from "@/lib/types/users"

const NAV_LINKS = [
    { label: "Home", href: "/" },
    { label: "Harvest Batches", href: "/batches" },
    { label: "AI Assistant", href: "/assistant" },
    { label: "About", href: "/about" },
]

export function SiteNavbar() {
    const pathname = usePathname()
    const router = useRouter()
    const [open, setOpen] = React.useState(false)
    const [menuOpen, setMenuOpen] = React.useState(false)
    const menuRef = React.useRef<HTMLDivElement>(null)
    const { data: session, isPending } = useSession()
    const role = toUserRole(session?.user.role)

    React.useEffect(() => {
        function onKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setOpen(false)
                setMenuOpen(false)
            }
        }
        function onPointerDown(event: PointerEvent) {
            if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false)
        }
        window.addEventListener("keydown", onKeyDown)
        window.addEventListener("pointerdown", onPointerDown)
        return () => {
            window.removeEventListener("keydown", onKeyDown)
            window.removeEventListener("pointerdown", onPointerDown)
        }
    }, [])

    const handleSignOut = async () => {
        setMenuOpen(false)
        const { error } = await signOut()
        if (error) {
            toast.error("Could not log out. Please try again.")
            return
        }
        toast.success("Logged out")
        router.push("/")
        router.refresh()
    }

    const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`))

    return (
        <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
            <div className="container-page flex h-16 items-center justify-between gap-4">
                <Logo />

                <nav aria-label="Main navigation" className="hidden h-full md:block">
                    <ul className="flex h-full items-center gap-7">
                        {NAV_LINKS.map((link) => (
                            <li key={link.href} className="h-full">
                                <Link
                                    href={link.href}
                                    aria-current={isActive(link.href) ? "page" : undefined}
                                    className={cn(
                                        "flex h-full items-center border-b-[3px] border-transparent pt-[3px] font-medium transition-colors hover:text-primary",
                                        isActive(link.href) ? "border-mango font-semibold" : "text-muted-foreground",
                                    )}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="flex items-center gap-2">
                    <ThemeToggle />
                    {isPending ? (
                        <span className="size-10 animate-pulse rounded-full bg-muted" />
                    ) : session ? (
                        <div ref={menuRef} className="relative">
                            <button
                                type="button"
                                onClick={() => setMenuOpen((value) => !value)}
                                aria-expanded={menuOpen}
                                aria-label="Open account menu"
                                className="flex rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                            >
                                <UserAvatar src={session.user.image} name={session.user.name} className="size-10" />
                            </button>
                            {menuOpen ? (
                                <div className="surface-card absolute right-0 mt-2 w-60 overflow-hidden shadow-lg">
                                    <div className="border-b border-border p-4">
                                        <p className="truncate font-semibold">{session.user.name}</p>
                                        <span className="mt-1 inline-block rounded bg-mango/25 px-2 py-0.5 text-xs font-semibold">
                                            {ROLE_META[role].label}
                                        </span>
                                    </div>
                                    <Link
                                        href={`/dashboard/${role}`}
                                        onClick={() => setMenuOpen(false)}
                                        className="flex items-center gap-2.5 px-4 py-3 font-medium hover:bg-muted"
                                    >
                                        <LayoutDashboard aria-hidden className="size-4" />
                                        Dashboard
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={handleSignOut}
                                        className="flex w-full items-center gap-2.5 border-t border-border px-4 py-3 font-medium text-destructive hover:bg-muted"
                                    >
                                        <LogOut aria-hidden className="size-4" />
                                        Logout
                                    </button>
                                </div>
                            ) : null}
                        </div>
                    ) : (
                        <div className="hidden items-center gap-2 md:flex">
                            <Link href="/login" className="btn btn-outline btn-sm">Login</Link>
                            <Link href="/register" className="btn btn-brand btn-sm">Register</Link>
                        </div>
                    )}
                    <button
                        type="button"
                        aria-expanded={open}
                        aria-controls="site-navbar-mobile"
                        aria-label={open ? "Close menu" : "Open menu"}
                        onClick={() => setOpen((value) => !value)}
                        className="flex size-10 items-center justify-center rounded-md border border-border md:hidden"
                    >
                        {open ? <X className="size-5" /> : <Menu className="size-5" />}
                    </button>
                </div>
            </div>

            {open ? (
                <div id="site-navbar-mobile" className="border-t border-border bg-card md:hidden">
                    <ul className="container-page py-2">
                        {NAV_LINKS.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    onClick={() => setOpen(false)}
                                    aria-current={isActive(link.href) ? "page" : undefined}
                                    className={cn(
                                        "block border-l-[3px] border-transparent px-3 py-2.5 font-medium",
                                        isActive(link.href) && "border-mango bg-muted font-semibold",
                                    )}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    {!session && !isPending ? (
                        <div className="container-page grid grid-cols-2 gap-2 pb-4">
                            <Link href="/login" onClick={() => setOpen(false)} className="btn btn-outline">Login</Link>
                            <Link href="/register" onClick={() => setOpen(false)} className="btn btn-brand">Register</Link>
                        </div>
                    ) : null}
                </div>
            ) : null}
        </header>
    )
}
