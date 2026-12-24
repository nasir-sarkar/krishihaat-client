'use server'
import { notFound } from "next/navigation"
import { authFetch, publicFetch } from "@/lib/core/server"
import type { Batch, BatchDetails, BatchPage } from "@/lib/types/batches"
import type { BatchSummary, Order } from "@/lib/types/orders"

export const getBatches = async (query = ""): Promise<BatchPage> => {
    const res = await publicFetch(`/api/batches?${query}`)
    if (!res.ok) throw new Error("Could not load harvest batches")
    return res.json()
}

export const getBatchById = async (batchId: string): Promise<BatchDetails> => {
    const res = await publicFetch(`/api/batches/${encodeURIComponent(batchId)}`)
    if (res.status === 404) notFound()
    if (!res.ok) throw new Error("Could not load this batch")
    return res.json()
}

export const getMyBatches = async (): Promise<Batch[]> => {
    const res = await authFetch("/api/operator/batches")
    return res.json()
}

export const getAdminBatches = async (status = ""): Promise<Batch[]> => {
    const res = await authFetch(`/api/admin/batches?status=${encodeURIComponent(status)}`)
    return res.json()
}

export const getBatchOrders = async (batchId: string): Promise<{ batch: Batch; orders: Order[]; summary: BatchSummary }> => {
    const res = await authFetch(`/api/batches/${encodeURIComponent(batchId)}/orders`)
    return res.json()
}
