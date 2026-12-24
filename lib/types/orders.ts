export type OrderStatus = "pending" | "confirmed" | "dispatched" | "delivered" | "failed" | "cancelled"
export type PaymentStatus = "unpaid" | "paid" | "refund_pending"
export type TransactionStatus = "VALID" | "FAILED" | "CANCELLED"

export type Order = {
    _id: string
    batchId: string
    batchTitle: string
    cropName: string
    image: string
    harvestDate: string
    farmName: string
    buyerName: string
    buyerEmail: string
    buyerPhone: string
    deliveryAddress: string
    deliveryDistrict: string
    quantityKg: number
    pricePerKg: number
    deliveryCharge: number
    totalAmount: number
    status: OrderStatus
    paymentStatus: PaymentStatus
    tranId: string
    rating?: number
    review?: string
    createdAt: string
}

export type OrderFormData = {
    batchId: string
    quantityKg: number
    buyerPhone: string
    deliveryDistrict: string
    deliveryAddress: string
}

export type Payment = {
    _id: string
    tranId: string
    amount: number
    status: TransactionStatus
    cardType?: string
    buyerEmail: string
    operatorEmail: string
    cropName: string
    batchTitle?: string
    createdAt: string
}

export type BatchSummary = {
    totalOrders: number
    totalKgSold: number
    kgLeft: number
    revenue: number
}
