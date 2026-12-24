import type { Metadata } from "next"
import Link from "next/link"
import { Star } from "lucide-react"
import { KgMeter } from "@/components/shared/kg-meter"
import { StatusBadge } from "@/components/shared/status-badge"
import { getBatchById } from "@/lib/api/batches"
import { formatDate, formatKg, formatTaka } from "@/lib/formatters"
import { OrderPanel } from "./_components/order-panel"

export const metadata: Metadata = { title: "Batch Details" }

export default async function BatchDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const batch = await getBatchById(id)

    const facts = [
        { label: "District", value: batch.district },
        { label: "Harvest date", value: formatDate(batch.harvestDate) },
        { label: "Minimum order", value: formatKg(batch.minOrderKg) },
        { label: "Delivery charge", value: `${formatTaka(batch.deliveryCharge)} per order` },
    ]

    return (
        <div className="container-page py-8">
            <Link href="/batches" className="text-sm font-semibold text-primary underline underline-offset-4">
                Back to all batches
            </Link>

            <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px]">
                <div className="min-w-0">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-muted">
                        <img src={batch.image} alt={batch.title} className="size-full object-cover" />
                        {batch.availableKg === 0 ? (
                            <StatusBadge status="soldout" className="absolute top-4 right-4 bg-destructive px-3 py-1 text-sm text-white dark:text-[#2a0e0b]" />
                        ) : null}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2">
                        <span className="rounded bg-muted px-2 py-0.5 text-sm font-semibold">{batch.cropName}</span>
                        <span className="rounded bg-muted px-2 py-0.5 text-sm font-semibold">{batch.category}</span>
                        {batch.status !== "open" ? <StatusBadge status={batch.status} /> : null}
                    </div>
                    <h1 className="page-title mt-3">{batch.title}</h1>
                    <p className="mt-4 max-w-2xl leading-relaxed whitespace-pre-line">{batch.description}</p>

                    <dl className="mt-8 grid grid-cols-2 border-t border-border">
                        {facts.map((fact) => (
                            <div key={fact.label} className="border-b border-border py-4 pr-4">
                                <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                                <dd className="mt-1 text-lg font-bold">{fact.value}</dd>
                            </div>
                        ))}
                    </dl>

                    <section className="surface-card mt-8 p-5">
                        <h2 className="text-xl font-bold">Grown by</h2>
                        <dl className="mt-4 grid gap-4 sm:grid-cols-3">
                            <div>
                                <dt className="text-sm text-muted-foreground">Farm</dt>
                                <dd className="font-semibold">{batch.farmName}</dd>
                            </div>
                            <div>
                                <dt className="text-sm text-muted-foreground">Operator</dt>
                                <dd className="font-semibold">{batch.operatorName}</dd>
                            </div>
                            <div>
                                <dt className="text-sm text-muted-foreground">District</dt>
                                <dd className="font-semibold">{batch.operatorDistrict}</dd>
                            </div>
                        </dl>
                    </section>

                    {batch.reviews.length > 0 ? (
                        <section className="mt-10">
                            <h2 className="text-xl font-bold">
                                Buyer reviews of this farm
                            </h2>
                            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                                <Star aria-hidden className="size-4 fill-mango text-mango" />
                                {batch.farmRating?.toFixed(1)} average from {batch.reviewCount} {batch.reviewCount === 1 ? "review" : "reviews"}
                            </p>
                            <ul className="mt-3 divide-y divide-border">
                                {batch.reviews.map((review) => (
                                    <li key={review._id} className="py-4">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <p className="font-semibold">{review.buyerName}</p>
                                            <p className="flex gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                                                {Array.from({ length: 5 }, (_, index) => (
                                                    <Star key={index} aria-hidden className={index < review.rating ? "size-4 fill-mango text-mango" : "size-4 text-input"} />
                                                ))}
                                            </p>
                                        </div>
                                        <p className="mt-1">{review.review}</p>
                                        <p className="mt-1 text-sm text-muted-foreground">{review.cropName}, {formatDate(review.reviewedAt)}</p>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ) : null}
                </div>

                <aside id="order" className="scroll-mt-20">
                    <div className="surface-card p-5 lg:sticky lg:top-20">
                        <p>
                            <span className="font-heading text-3xl font-bold">{formatTaka(batch.pricePerKg)}</span>
                            <span className="text-muted-foreground"> per kg</span>
                        </p>
                        <KgMeter available={batch.availableKg} total={batch.totalKg} className="mt-4" />
                        <div className="mt-5">
                            <OrderPanel batch={batch} />
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    )
}
