export type BatchStatus = "open" | "dispatched" | "delivered" | "cancelled"

export type BatchFormData = {
    cropId: string
    title: string
    description: string
    image: string
    district: string
    harvestDate: string
    totalKg: string
    pricePerKg: string
    minOrderKg: string
    deliveryCharge: string
}

export type Batch = {
    _id: string
    cropId: string
    cropName: string
    category: string
    title: string
    description: string
    image: string
    district: string
    harvestDate: string
    totalKg: number
    availableKg: number
    pricePerKg: number
    minOrderKg: number
    deliveryCharge: number
    status: BatchStatus
    operatorName: string
    operatorEmail: string
    farmName: string
    createdAt: string
    farmRating?: number
    reviewCount?: number
    confirmedOrders?: number
}

export type Review = {
    _id: string
    buyerName: string
    cropName: string
    rating: number
    review: string
    reviewedAt: string
}

export type BatchDetails = Batch & {
    operatorDistrict: string
    reviews: Review[]
}

export type BatchPage = {
    batches: Batch[]
    total: number
    page: number
    totalPages: number
}
