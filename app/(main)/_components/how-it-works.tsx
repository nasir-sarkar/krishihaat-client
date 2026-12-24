const STEPS = [
    { title: "Choose a Harvest", text: "Look through open batches by crop, district, price and harvest date." },
    { title: "Pre-order in kg", text: "Say how many kilos you want. The total, with delivery, is shown as you type." },
    { title: "Pay Securely", text: "Pay with bKash, Nagad or card through SSLCommerz. Your kilos are then reserved." },
    { title: "Get It Delivered After Harvest", text: "The farmer group picks, packs and dispatches. Track each step from your orders." },
]

export function HowItWorks() {
    return (
        <section className="container-page mt-20">
            <h2 className="section-title">How KrishiHaat Works</h2>
            <ol className="mt-8 grid gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                {STEPS.map((step, index) => (
                    <li key={step.title} className="border-t-2 border-primary pt-5 pr-6">
                        <span className="font-heading text-4xl font-bold text-mango">{index + 1}</span>
                        <h3 className="mt-2 text-lg font-bold">{step.title}</h3>
                        <p className="mt-1.5 leading-relaxed text-muted-foreground">{step.text}</p>
                    </li>
                ))}
            </ol>
        </section>
    )
}
