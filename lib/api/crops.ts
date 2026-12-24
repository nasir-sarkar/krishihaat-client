'use server'
import { publicFetch } from "@/lib/core/server"
import type { Crop } from "@/lib/types/crops"

export const getCrops = async (activeOnly = false): Promise<Crop[]> => {
    const res = await publicFetch(`/api/crops${activeOnly ? "?active=true" : ""}`)
    if (!res.ok) throw new Error("Could not load crops")
    return res.json()
}
