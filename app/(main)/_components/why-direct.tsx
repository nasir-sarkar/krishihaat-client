import { Fragment } from "react"
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const CHAINS = [
    { title: "The usual route", stops: ["Farmer", "Aratdar", "Wholesaler", "Retailer", "You"], direct: false },
    { title: "Through KrishiHaat", stops: ["Farmer group", "You"], direct: true },
]

const POINTS = [
    { title: "You know the source", text: "Every batch names the farm group, the district and the expected harvest date." },
    { title: "Farmers know the demand", text: "Orders are paid before picking, so less is wasted and nothing is sold in a panic." },
    { title: "Sellers are checked", text: "An admin verifies each farmer group before it can post a single batch." },
]

export function WhyDirect() {
    return (
        <section className="mt-20 border-y border-border bg-card py-16">
            <div className="container-page grid gap-12 lg:grid-cols-2">
                <div>
                    <h2 className="section-title">Why buy from the farmer</h2>
                    <p className="lead mt-2">Fewer hands between the field and your kitchen.</p>
                    <div className="mt-8 space-y-7">
                        {CHAINS.map((chain) => (
                            <div key={chain.title}>
                                <h3 className="font-bold">{chain.title}</h3>
                                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                                    {chain.stops.map((stop, index) => (
                                        <Fragment key={stop}>
                                            {index > 0 ? <ChevronRight aria-hidden className="size-4 text-muted-foreground" /> : null}
                                            <span
                                                className={cn(
                                                    "rounded-md border px-3 py-1.5 text-sm font-semibold",
                                                    chain.direct ? "border-primary bg-primary text-primary-foreground" : "border-input",
                                                )}
                                            >
                                                {stop}
                                            </span>
                                        </Fragment>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <ul className="divide-y divide-border self-center">
                    {POINTS.map((point) => (
                        <li key={point.title} className="py-5 first:pt-0 last:pb-0">
                            <h3 className="text-lg font-bold">{point.title}</h3>
                            <p className="mt-1 leading-relaxed text-muted-foreground">{point.text}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
