import { requireRole } from "@/lib/core/server"

const UserDashboardLayout = async ({ children }: { children: React.ReactNode }) => {
    await requireRole("user")
    return children
}

export default UserDashboardLayout
