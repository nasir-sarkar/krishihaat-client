'use server'
import { protectedMutation } from "@/lib/core/server"
import type { OrderFormData } from "@/lib/types/orders"

export const createOrder = async (data: OrderFormData) =>
    protectedMutation<{ gatewayUrl: string }>("/api/orders", "POST", data)

export const reviewOrder = async (id: string, data: { rating: number; review: string }) =>
    protectedMutation(`/api/orders/${encodeURIComponent(id)}/review`, "POST", data)
