import { FilterTabs, PageContainer, PageHeader, TableCard } from "@/components/dashboard/page-shell"
import { EmptyState } from "@/components/shared/empty-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { UserAvatar } from "@/components/shared/user-avatar"
import { getUsers } from "@/lib/api/users"
import { formatDate } from "@/lib/formatters"
import { ROLE_META, toUserRole } from "@/lib/types/users"
import { VerifyButton } from "./_components/verify-button"

const FILTERS = [
    { value: "", label: "All roles" },
    { value: "user", label: "Users" },
    { value: "operator", label: "Operators" },
    { value: "admin", label: "Admins" },
]

export default async function AdminUsersPage({ searchParams }: { searchParams: Promise<{ role?: string }> }) {
    const { role = "" } = await searchParams
    const users = await getUsers(role)

    return (
        <PageContainer>
            <PageHeader title="Manage Users" subtitle="Verify farmer groups before they can sell." />
            <FilterTabs basePath="/dashboard/admin/users" param="role" active={role} options={FILTERS} />
            {users.length === 0 ? (
                <EmptyState title="No users found" description="No account has this role yet." />
            ) : (
                <TableCard>
                    <table className="data-table min-w-[900px]">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>District</th>
                                <th>Joined</th>
                                <th>Verification</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => {
                                const userRole = toUserRole(user.role)
                                const isOperator = userRole === "operator"
                                return (
                                    <tr key={user._id}>
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <UserAvatar src={user.image} name={user.name} />
                                                <div>
                                                    <p className="font-semibold">{user.name}</p>
                                                    {isOperator ? <p className="text-muted-foreground">{user.farmName}</p> : null}
                                                </div>
                                            </div>
                                        </td>
                                        <td>{user.email}</td>
                                        <td>{ROLE_META[userRole].label}</td>
                                        <td>{user.district || "Not set"}</td>
                                        <td className="whitespace-nowrap">{formatDate(user.createdAt)}</td>
                                        <td>{isOperator ? <StatusBadge status={user.isVerified ? "verified" : "waiting"} /> : null}</td>
                                        <td>{isOperator ? <VerifyButton userId={user._id} name={user.name} verified={Boolean(user.isVerified)} /> : null}</td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </TableCard>
            )}
        </PageContainer>
    )
}
