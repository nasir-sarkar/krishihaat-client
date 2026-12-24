import { jsPDF } from "jspdf"
import { formatDate, formatTaka } from "@/lib/formatters"
import type { Order } from "@/lib/types/orders"

export const downloadInvoice = (order: Order) => {
    const doc = new jsPDF({ unit: "mm", format: "a4" })
    const left = 20
    const right = 190
    let y = 24

    const row = (label: string, value: string) => {
        doc.setFont("helvetica", "normal")
        doc.text(label, left, y)
        const lines = doc.splitTextToSize(value, 110) as string[]
        doc.text(lines, right, y, { align: "right" })
        y += 7 * lines.length
    }

    const rule = () => {
        doc.setDrawColor(200)
        doc.line(left, y, right, y)
        y += 9
    }

    doc.setFont("helvetica", "bold")
    doc.setFontSize(20)
    doc.text("KrishiHaat", left, y)
    doc.setFontSize(12)
    doc.text("Invoice", right, y, { align: "right" })
    y += 8
    rule()

    doc.setFontSize(11)
    row("Transaction ID", order.tranId)
    row("Order date", formatDate(order.createdAt))
    row("Payment", order.paymentStatus === "paid" ? "Paid" : "Refund pending")
    rule()
    row("Buyer", order.buyerName)
    row("Email", order.buyerEmail)
    row("Phone", order.buyerPhone)
    row("Delivery address", `${order.deliveryAddress}, ${order.deliveryDistrict}`)
    rule()
    row("Batch", order.batchTitle)
    row("Farm", order.farmName)
    row("Harvest date", formatDate(order.harvestDate))
    rule()
    row(`${order.quantityKg} kg x ${formatTaka(order.pricePerKg)}`, formatTaka(order.quantityKg * order.pricePerKg))
    row("Delivery charge", formatTaka(order.deliveryCharge))
    rule()
    doc.setFont("helvetica", "bold")
    doc.setFontSize(14)
    doc.text("Total", left, y)
    doc.text(formatTaka(order.totalAmount), right, y, { align: "right" })

    doc.save(`KrishiHaat-invoice-${order.tranId}.pdf`)
}
