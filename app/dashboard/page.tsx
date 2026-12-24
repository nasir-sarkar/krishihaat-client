import { redirect } from "next/navigation"
import { requireRole } from "@/lib/core/server"
import { toUserRole } from "@/lib/types/users"

export default async function DashboardIndexPage() {
    const session = await requireRole()
    redirect(`/dashboard/${toUserRole(session.user.role)}`)
}
