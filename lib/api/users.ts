'use server'
import { authFetch } from "@/lib/core/server"
import type { UserRow } from "@/lib/types/users"

export const getUsers = async (role = ""): Promise<UserRow[]> => {
    const res = await authFetch(`/api/admin/users?role=${encodeURIComponent(role)}`)
    return res.json()
}
