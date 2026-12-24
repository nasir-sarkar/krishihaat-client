import Link from "next/link"
import type { Crop } from "@/lib/types/crops"

export function CropsInSeason({ crops }: { crops: Crop[] }) {
    if (crops.length === 0) return null

    return (
        <section className="container-page mt-20">
            <h2 className="section-title">Crops and their seasons</h2>
            <p className="lead mt-2">Each crop has its own window. Pick one to see what is open right now.</p>
            <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {crops.slice(0, 8).map((crop) => (
                    <li key={crop._id}>
                        <Link href={`/batches?search=${encodeURIComponent(crop.name)}`} className="group block">
                            <div className="aspect-[4/3] overflow-hidden rounded-lg bg-muted">
                                <img
                                    src={crop.image}
                                    alt={crop.name}
                                    loading="lazy"
                                    className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                            <h3 className="mt-3 font-bold group-hover:underline">{crop.name}</h3>
                            <p className="text-sm text-muted-foreground">{crop.season}</p>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    )
}
