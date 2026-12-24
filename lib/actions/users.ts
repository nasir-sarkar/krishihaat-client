'use server'
import { protectedMutation } from "@/lib/core/server"

export const verifyOperator = async (userId: string, isVerified: boolean) =>
    protectedMutation(`/api/admin/users/${encodeURIComponent(userId)}/verify`, "PATCH", { isVerified })
