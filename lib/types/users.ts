export type UserRole = "user" | "operator" | "admin"

export const ROLE_META: Record<UserRole, { label: string }> = {
    user: { label: "User" },
    operator: { label: "Operator" },
    admin: { label: "Admin" },
}

export const toUserRole = (role: string | null | undefined): UserRole =>
    role && role in ROLE_META ? (role as UserRole) : "user"

export type UserRow = {
    _id: string
    name: string
    email: string
    image?: string
    role: UserRole
    district?: string
    farmName?: string
    isVerified?: boolean
    createdAt: string
}
