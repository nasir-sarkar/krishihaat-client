const TIME_ZONE = "Asia/Dhaka"

export const formatTaka = (amount: number) => `BDT ${amount.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`

export const formatKg = (kg: number) => `${kg.toLocaleString("en-IN")} kg`

export const formatDate = (value: string) =>
    new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: TIME_ZONE })

export const formatDay = (value: string) =>
    new Date(value).toLocaleDateString("en-GB", { day: "numeric", timeZone: TIME_ZONE })

export const formatMonth = (value: string) =>
    new Date(value).toLocaleDateString("en-GB", { month: "short", timeZone: TIME_ZONE })

export const toDateInput = (value: string) => new Date(value).toLocaleDateString("en-CA", { timeZone: TIME_ZONE })

export const tomorrowInput = () => toDateInput(new Date(Date.now() + 86400000).toISOString())

export const hasPassed = (value: string) => new Date(value).getTime() < Date.now()

export const safeRedirect = (value: string | null | undefined) =>
    value && value.startsWith("/") && !value.startsWith("//") && !value.includes("\\") ? value : "/dashboard"
