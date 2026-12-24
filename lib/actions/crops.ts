'use server'
import { protectedMutation } from "@/lib/core/server"
import type { CropFormData } from "@/lib/types/crops"

export const createCrop = async (data: CropFormData) => protectedMutation("/api/crops", "POST", data)

export const updateCrop = async (id: string, data: CropFormData | { isActive: boolean }) =>
    protectedMutation(`/api/crops/${encodeURIComponent(id)}`, "PATCH", data)

export const deleteCrop = async (id: string) => protectedMutation(`/api/crops/${encodeURIComponent(id)}`, "DELETE")
