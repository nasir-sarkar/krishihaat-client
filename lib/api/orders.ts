'use server'
import { authFetch } from "@/lib/core/server"
import type { Order, Payment } from "@/lib/types/orders"

export const getMyOrders = async (query = ""): Promise<Order[]> => {
    const res = await authFetch(`/api/orders/my?${query}`)
    return res.json()
}

export const getMyPayments = async (): Promise<Payment[]> => {
    const res = await authFetch("/api/payments/my")
    return res.json()
}

export const getAdminPayments = async (status = ""): Promise<{ payments: Payment[]; totalRevenue: number }> => {
    const res = await authFetch(`/api/admin/payments?status=${encodeURIComponent(status)}`)
    return res.json()
}
