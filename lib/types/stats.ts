export type BuyerStats = {
    totalOrders: number
    activeOrders: number
    totalKg: number
    totalSpent: number
}

export type OperatorStats = {
    totalBatches: number
    openBatches: number
    totalKgSold: number
    totalRevenue: number
}

export type AdminStats = {
    totalUsers: number
    totalOperators: number
    pendingOperators: number
    totalBatches: number
    totalRevenue: number
    revenueByCategory: { category: string; revenue: number }[]
}
