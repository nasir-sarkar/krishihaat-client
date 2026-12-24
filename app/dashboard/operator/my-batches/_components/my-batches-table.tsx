"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Pencil, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { ConfirmDialog } from "@/app/components/ConfirmDialog"
import { TableCard } from "@/components/dashboard/page-shell"
import { StatusBadge } from "@/components/shared/status-badge"
import { Modal } from "@/components/ui/dialog"
import { deleteBatch, updateBatchStatus } from "@/lib/actions/batches"
import { formatDate, formatKg, formatTaka } from "@/lib/formatters"
import type { Batch, BatchStatus } from "@/lib/types/batches"
import type { Crop } from "@/lib/types/crops"
import { BatchForm } from "./batch-form"

export function MyBatchesTable({
    batches,
    crops,
    operator,
    verified,
}: {
    batches: Batch[]
    crops: Crop[]
    operator: { name: string; email: string; farmName: string }
    verified: boolean
}) {
    const router = useRouter()
    const [editing, setEditing] = useState<Batch | null>(null)

    const changeStatus = async (batch: Batch, status: BatchStatus) => {
        const result = await updateBatchStatus(batch._id, status)
        if (!result.ok) {
            toast.error(result.message)
            return
        }
        toast.success(`Batch marked ${status}`)
        router.refresh()
    }

    const handleDelete = async (batch: Batch) => {
        const result = await deleteBatch(batch._id)
        if (!result.ok) {
            toast.error(result.message)
            return
        }
        toast.success("Batch deleted")
        router.refresh()
    }

    return (
        <>
            <TableCard>
                <table className="data-table min-w-[1000px]">
                    <thead>
                        <tr>
                            <th>Batch</th>
                            <th>Harvest date</th>
                            <th>Sold / total</th>
                            <th>Price per kg</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {batches.map((batch) => (
                            <tr key={batch._id}>
                                <td>
                                    <div className="flex min-w-52 items-center gap-3">
                                        <img src={batch.image} alt="" className="size-12 shrink-0 rounded-md object-cover" />
                                        <div>
                                            <p className="font-semibold">{batch.title}</p>
                                            <p className="text-muted-foreground">{batch.cropName}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="whitespace-nowrap">{formatDate(batch.harvestDate)}</td>
                                <td className="whitespace-nowrap">{batch.totalKg - batch.availableKg} / {formatKg(batch.totalKg)}</td>
                                <td className="whitespace-nowrap">{formatTaka(batch.pricePerKg)}</td>
                                <td><StatusBadge status={batch.status} /></td>
                                <td>
                                    <div className="flex min-w-[18rem] flex-wrap items-center gap-2">
                                        <Link href={`/dashboard/operator/my-batches/${batch._id}`} className="btn btn-outline btn-sm">View Orders</Link>
                                        {verified && batch.status === "open" ? (
                                            <>
                                                <ConfirmDialog
                                                    trigger={<button type="button" className="btn btn-brand btn-sm">Mark Dispatched</button>}
                                                    title="Mark this batch dispatched?"
                                                    description="All confirmed orders will move to Dispatched and the batch will stop taking new orders."
                                                    confirmLabel="Mark Dispatched"
                                                    danger={false}
                                                    onConfirm={() => changeStatus(batch, "dispatched")}
                                                />
                                                <ConfirmDialog
                                                    trigger={<button type="button" className="btn btn-outline btn-sm text-destructive">Cancel Batch</button>}
                                                    title="Cancel this batch?"
                                                    description="Every paid order in this batch will be cancelled and marked Refund Pending. This cannot be undone."
                                                    confirmLabel="Cancel Batch"
                                                    onConfirm={() => changeStatus(batch, "cancelled")}
                                                />
                                                <button type="button" onClick={() => setEditing(batch)} aria-label={`Edit ${batch.title}`} className="btn btn-outline btn-sm w-9 px-0">
                                                    <Pencil aria-hidden className="size-4" />
                                                </button>
                                            </>
                                        ) : null}
                                        {verified && batch.status === "dispatched" ? (
                                            <ConfirmDialog
                                                trigger={<button type="button" className="btn btn-brand btn-sm">Mark Delivered</button>}
                                                title="Mark this batch delivered?"
                                                description="All dispatched orders will move to Delivered. This is final."
                                                confirmLabel="Mark Delivered"
                                                danger={false}
                                                onConfirm={() => changeStatus(batch, "delivered")}
                                            />
                                        ) : null}
                                        {verified && !batch.confirmedOrders ? (
                                            <ConfirmDialog
                                                trigger={
                                                    <button type="button" aria-label={`Delete ${batch.title}`} className="btn btn-outline btn-sm w-9 px-0 text-destructive">
                                                        <Trash2 aria-hidden className="size-4" />
                                                    </button>
                                                }
                                                title="Delete this batch?"
                                                description="The batch will be removed permanently."
                                                confirmLabel="Delete"
                                                onConfirm={() => handleDelete(batch)}
                                            />
                                        ) : null}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </TableCard>

            <Modal open={Boolean(editing)} onOpenChange={(open) => !open && setEditing(null)} title="Edit batch">
                {editing ? <BatchForm key={editing._id} batch={editing} crops={crops} operator={operator} onSaved={() => setEditing(null)} /> : null}
            </Modal>
        </>
    )
}
