"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { MapPin, Star } from "lucide-react"
import { KgMeter } from "@/components/shared/kg-meter"
import { StatusBadge } from "@/components/shared/status-badge"
import { formatDate, formatDay, formatMonth, formatTaka, hasPassed } from "@/lib/formatters"
import type { Batch } from "@/lib/types/batches"

const BatchCard = ({ batch, index = 0 }: { batch: Batch; index?: number }) => {
    const soldOut = batch.availableKg === 0
    const closed = soldOut || batch.status !== "open" || hasPassed(batch.harvestDate) || batch.availableKg < batch.minOrderKg

    return (
        <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: (index % 3) * 0.06 }}
            whileHover={{ y: -4 }}
            className="surface-card flex h-full w-full flex-col overflow-hidden"
        >
            <div className="relative aspect-[4/3] bg-muted">
                <img src={batch.image} alt={batch.title} loading="lazy" className="size-full object-cover" />
                <div
                    title={`Harvest date ${formatDate(batch.harvestDate)}`}
                    className="absolute top-0 left-4 w-16 rounded-b-md bg-mango pt-1.5 pb-2 text-center text-[#1f2a12]"
                >
                    <span className="block text-xs leading-tight font-semibold">Harvest</span>
                    <span className="block font-heading text-2xl leading-none font-bold">{formatDay(batch.harvestDate)}</span>
                    <span className="block text-sm leading-tight font-semibold">{formatMonth(batch.harvestDate)}</span>
                </div>
                {soldOut ? <StatusBadge status="soldout" className="absolute top-3 right-3 bg-destructive text-white dark:text-[#2a0e0b]" /> : null}
            </div>

            <div className="flex flex-1 flex-col p-4">
                <h3 className="line-clamp-2 min-h-[3.25rem] text-lg leading-snug font-bold">{batch.title}</h3>
                <div className="mt-2 flex items-center justify-between gap-3 text-sm text-muted-foreground">
                    <span className="truncate">{batch.cropName}</span>
                    <span className="flex shrink-0 items-center gap-1">
                        <MapPin aria-hidden className="size-3.5" />
                        {batch.district}
                    </span>
                </div>
                <div className="mt-1 flex items-center justify-between gap-3 text-sm">
                    <span className="truncate">{batch.farmName}</span>
                    {batch.reviewCount ? (
                        <span className="flex shrink-0 items-center gap-1 font-semibold">
                            <Star aria-hidden className="size-3.5 fill-mango text-mango" />
                            {batch.farmRating?.toFixed(1)}
                            <span className="font-normal text-muted-foreground">({batch.reviewCount})</span>
                        </span>
                    ) : null}
                </div>

                <div className="mt-4 border-t border-border pt-3">
                    <p>
                        <span className="font-heading text-2xl font-bold">{formatTaka(batch.pricePerKg)}</span>
                        <span className="text-sm text-muted-foreground"> per kg</span>
                    </p>
                </div>
                <KgMeter available={batch.availableKg} total={batch.totalKg} className="mt-3" />

                <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
                    <Link href={`/batches/${batch._id}`} className="btn btn-outline px-2">
                        View Details
                    </Link>
                    {closed ? (
                        <button type="button" disabled className="btn btn-brand px-2">
                            {soldOut ? "Sold Out" : "Closed"}
                        </button>
                    ) : (
                        <Link href={`/batches/${batch._id}#order`} className="btn btn-brand px-2">
                            Pre-order
                        </Link>
                    )}
                </div>
            </div>
        </motion.article>
    )
}

export default BatchCard
