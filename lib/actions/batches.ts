'use server'
import { protectedMutation } from "@/lib/core/server"
import type { BatchFormData, BatchStatus } from "@/lib/types/batches"

export const createBatch = async (data: BatchFormData) => protectedMutation("/api/batches", "POST", data)

export const updateBatch = async (id: string, data: BatchFormData) =>
    protectedMutation(`/api/batches/${encodeURIComponent(id)}`, "PATCH", data)

export const deleteBatch = async (id: string) => protectedMutation(`/api/batches/${encodeURIComponent(id)}`, "DELETE")

export const updateBatchStatus = async (id: string, status: BatchStatus) =>
    protectedMutation(`/api/batches/${encodeURIComponent(id)}/status`, "PATCH", { status })
