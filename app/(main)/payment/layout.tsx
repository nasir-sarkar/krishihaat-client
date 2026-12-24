import { requireRole } from "@/lib/core/server"

const PaymentLayout = async ({ children }: { children: React.ReactNode }) => {
    await requireRole("user")
    return children
}

export default PaymentLayout
