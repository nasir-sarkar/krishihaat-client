"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
    ArrowLeftRight,
    Boxes,
    CreditCard,
    Home,
    LayoutDashboard,
    PlusCircle,
    ShoppingBag,
    Sprout,
    UserRound,
    Users,
    Wheat,
    type LucideIcon,
} from "lucide-react"
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
    useSidebar,
} from "@/components/ui/sidebar"
import type { UserRole } from "@/lib/types/users"

type MenuItem = {
    name: string
    url: string
    icon: LucideIcon
}

const menuItemsByRole: Record<UserRole, MenuItem[]> = {
    user: [
        { name: "Overview", url: "/dashboard/user", icon: LayoutDashboard },
        { name: "My Orders", url: "/dashboard/user/orders", icon: ShoppingBag },
        { name: "Payment History", url: "/dashboard/user/payments", icon: CreditCard },
    ],
    operator: [
        { name: "Overview", url: "/dashboard/operator", icon: LayoutDashboard },
        { name: "Add a Batch", url: "/dashboard/operator/add-batch", icon: PlusCircle },
        { name: "My Batches", url: "/dashboard/operator/my-batches", icon: Boxes },
    ],
    admin: [
        { name: "Overview", url: "/dashboard/admin", icon: LayoutDashboard },
        { name: "Crops", url: "/dashboard/admin/crops", icon: Wheat },
        { name: "Users", url: "/dashboard/admin/users", icon: Users },
        { name: "All Batches", url: "/dashboard/admin/batches", icon: Boxes },
        { name: "Transactions", url: "/dashboard/admin/transactions", icon: ArrowLeftRight },
    ],
}

const sharedItems: MenuItem[] = [
    { name: "Profile", url: "/dashboard/profile", icon: UserRound },
    { name: "Back to Home", url: "/", icon: Home },
]

export function DashboardSidebar({ role }: { role: UserRole }) {
    const pathname = usePathname()
    const { setOpenMobile } = useSidebar()

    const isActive = (url: string) =>
        pathname === url || (url.split("/").length > 3 && pathname.startsWith(`${url}/`))

    const renderItems = (items: MenuItem[]) => (
        <SidebarMenu className="gap-1">
            {items.map((item) => (
                <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton
                        isActive={isActive(item.url)}
                        tooltip={item.name}
                        render={<Link href={item.url} onClick={() => setOpenMobile(false)} />}
                        className="h-10 text-[0.95rem]"
                    >
                        <item.icon />
                        <span>{item.name}</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            ))}
        </SidebarMenu>
    )

    return (
        <Sidebar collapsible="icon">
            <SidebarHeader className="h-16 justify-center border-b border-sidebar-border">
                <Link href="/" className="flex items-center gap-2.5 overflow-hidden">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-mango text-[#1f2a12] group-data-[collapsible=icon]:size-8">
                        <Sprout aria-hidden className="size-5" />
                    </span>
                    <span className="font-heading text-xl font-bold tracking-tight whitespace-nowrap group-data-[collapsible=icon]:hidden">KrishiHaat</span>
                </Link>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>{renderItems(menuItemsByRole[role])}</SidebarGroup>
                <SidebarGroup className="mt-auto border-t border-sidebar-border">{renderItems(sharedItems)}</SidebarGroup>
            </SidebarContent>
            <SidebarRail />
        </Sidebar>
    )
}
