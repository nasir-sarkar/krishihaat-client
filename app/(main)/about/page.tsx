import type { Metadata } from "next"
import Link from "next/link"
import { StatusBadge } from "@/components/shared/status-badge"

export const metadata: Metadata = { title: "How it works" }

const ROLES = [
    {
        title: "Buyers",
        steps: [
            "Register and browse open harvest batches.",
            "Pre-order the kilos you want and pay the full amount through SSLCommerz.",
            "Follow your order from confirmed to delivered, and review the farm afterwards.",
        ],
    },
    {
        title: "Farmer groups",
        steps: [
            "Register as an operator with your farm or group name.",
            "Wait for an admin to verify the account.",
            "Post a batch with its harvest date, quantity and price, then update its status as you dispatch.",
        ],
    },
    {
        title: "Admin",
        steps: [
            "Keeps the list of crops that batches can be created from.",
            "Verifies farmer groups before they sell.",
            "Watches batches, transactions and revenue.",
        ],
    },
]

const STAGES = [
    { status: "confirmed", text: "Your payment was validated and your kilos are reserved." },
    { status: "dispatched", text: "The farmer group has harvested and sent the batch out." },
    { status: "delivered", text: "The batch has reached buyers. You can now leave a review." },
    { status: "refund_pending", text: "The harvest failed or sold out as you paid. Your money is due back to you." },
]

const QUESTIONS = [
    { question: "When do orders close?", answer: "At the end of the expected harvest date shown on the batch." },
    { question: "When does the available quantity go down?", answer: "Only after a payment is validated, so an abandoned checkout never blocks anyone." },
    { question: "What if the crop is damaged by flood or storm?", answer: "The farmer group cancels the batch and every paid order is marked Refund Pending." },
    { question: "What happens if a payment fails?", answer: "Nothing is charged. You can go back to the batch and try again." },
]

export default function AboutPage() {
    return (
        <div className="container-page py-10">
            <h1 className="page-title">How KrishiHaat works</h1>
            <p className="lead mt-3">
                A haat is the weekly village market where growers sell what they have raised. KrishiHaat moves that meeting
                earlier: you agree to buy while the crop is still growing.
            </p>

            <section className="mt-12 grid gap-8 md:grid-cols-3">
                {ROLES.map((role) => (
                    <div key={role.title} className="border-t-2 border-primary pt-5">
                        <h2 className="text-xl font-bold">{role.title}</h2>
                        <ol className="mt-3 list-decimal space-y-2.5 pl-5 leading-relaxed text-muted-foreground marker:font-bold marker:text-foreground">
                            {role.steps.map((step) => (
                                <li key={step}>{step}</li>
                            ))}
                        </ol>
                    </div>
                ))}
            </section>

            <section className="mt-16">
                <h2 className="section-title">What your order status means</h2>
                <ul className="surface-card mt-6 divide-y divide-border">
                    {STAGES.map((stage) => (
                        <li key={stage.status} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center">
                            <span className="w-40 shrink-0">
                                <StatusBadge status={stage.status} />
                            </span>
                            <span>{stage.text}</span>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="mt-16 max-w-3xl">
                <h2 className="section-title">Common questions</h2>
                <div className="mt-6 divide-y divide-border border-y border-border">
                    {QUESTIONS.map((item) => (
                        <details key={item.question} className="group py-4">
                            <summary className="cursor-pointer font-semibold">{item.question}</summary>
                            <p className="mt-2 leading-relaxed text-muted-foreground">{item.answer}</p>
                        </details>
                    ))}
                </div>
                <Link href="/batches" className="btn btn-brand mt-8">Browse Harvests</Link>
            </section>
        </div>
    )
}
