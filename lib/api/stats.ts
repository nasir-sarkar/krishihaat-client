'use server'
import { authFetch } from "@/lib/core/server"
import type { AdminStats, BuyerStats, OperatorStats } from "@/lib/types/stats"

export const getBuyerStats = async (): Promise<BuyerStats> => {
    const res = await authFetch("/api/orders/my/stats")
    return res.json()
}

export const getOperatorStats = async (): Promise<OperatorStats> => {
    const res = await authFetch("/api/operator/stats")
    return res.json()
}

export const getAdminStats = async (): Promise<AdminStats> => {
    const res = await authFetch("/api/admin/stats")
    return res.json()
}
