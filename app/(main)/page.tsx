import Link from "next/link"
import { HeroSection } from "@/components/hero-section"
import { EmptyState } from "@/components/shared/empty-state"
import BatchCard from "@/app/components/BatchCard"
import { getBatches } from "@/lib/api/batches"
import { getCrops } from "@/lib/api/crops"
import { CropsInSeason } from "./_components/crops-in-season"
import { HowItWorks } from "./_components/how-it-works"
import { WhyDirect } from "./_components/why-direct"

export const dynamic = "force-dynamic"

export default async function HomePage() {
    const [{ batches }, crops] = await Promise.all([getBatches("available=true&limit=6"), getCrops(true)])

    return (
        <>
            <HeroSection />

            <section className="container-page mt-16">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h2 className="section-title">Open Harvest Batches</h2>
                        <p className="lead mt-2">The latest batches taking orders now.</p>
                    </div>
                    <Link href="/batches" className="btn btn-outline">See all batches</Link>
                </div>
                <div className="mt-8">
                    {batches.length === 0 ? (
                        <EmptyState title="No open batches yet" description="New harvests appear here as farmer groups post them." />
                    ) : (
                        <div className="grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {batches.map((batch, index) => (
                                <BatchCard key={batch._id} batch={batch} index={index} />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <HowItWorks />
            <CropsInSeason crops={crops} />
            <WhyDirect />
        </>
    )
}
