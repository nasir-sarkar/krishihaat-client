import { PageContainer, PageHeader } from "@/components/dashboard/page-shell"
import { VerificationBanner } from "@/components/dashboard/verification-banner"
import { getCrops } from "@/lib/api/crops"
import { getSession } from "@/lib/core/server"
import { BatchForm } from "../my-batches/_components/batch-form"

export default async function AddBatchPage() {
    const session = await getSession()
    const verified = Boolean(session?.user.isVerified)
    const crops = verified ? await getCrops(true) : []

    return (
        <PageContainer className="max-w-4xl">
            <PageHeader title="Add a Batch" subtitle="Post an upcoming harvest for buyers to pre-order." />
            {verified && session ? (
                <div className="surface-card p-5 sm:p-6">
                    <BatchForm crops={crops} operator={{ name: session.user.name, email: session.user.email, farmName: session.user.farmName ?? "" }} />
                </div>
            ) : (
                <VerificationBanner />
            )}
        </PageContainer>
    )
}
