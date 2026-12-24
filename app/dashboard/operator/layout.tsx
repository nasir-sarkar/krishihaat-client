import { requireRole } from "@/lib/core/server"

const OperatorDashboardLayout = async ({ children }: { children: React.ReactNode }) => {
    await requireRole("operator")
    return children
}

export default OperatorDashboardLayout
