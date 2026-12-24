import type { Metadata } from "next"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { TopBar } from "@/components/dashboard/top-bar"
import { DashboardSidebar } from "../components/DashboardSidebar"
import { requireRole } from "@/lib/core/server"
import { toUserRole } from "@/lib/types/users"

export const metadata: Metadata = { title: "Dashboard" }

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
    const session = await requireRole()
    const role = toUserRole(session.user.role)

    return (
        <SidebarProvider>
            <DashboardSidebar role={role} />
            <SidebarInset className="min-w-0">
                <TopBar role={role} user={{ name: session.user.name, image: session.user.image }} />
                {children}
            </SidebarInset>
        </SidebarProvider>
    )
}

export default DashboardLayout
