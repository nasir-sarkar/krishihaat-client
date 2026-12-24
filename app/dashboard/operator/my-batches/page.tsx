import Link from "next/link"
import { PageContainer, PageHeader } from "@/components/dashboard/page-shell"
import { VerificationBanner } from "@/components/dashboard/verification-banner"
import { EmptyState } from "@/components/shared/empty-state"
import { getMyBatches } from "@/lib/api/batches"
import { getCrops } from "@/lib/api/crops"
import { getSession } from "@/lib/core/server"
import { MyBatchesTable } from "./_components/my-batches-table"

export default async function MyBatchesPage() {
    const [session, batches, crops] = await Promise.all([getSession(), getMyBatches(), getCrops(true)])
    const verified = Boolean(session?.user.isVerified)

    return (
        <PageContainer>
            <PageHeader
                title="My Batches"
                subtitle="Update status, edit open batches and check who ordered."
                action={verified ? <Link href="/dashboard/operator/add-batch" className="btn btn-brand">Add a Batch</Link> : undefined}
            />
            {verified ? null : <VerificationBanner />}
            {batches.length === 0 || !session ? (
                <EmptyState title="No batches yet" description="Batches you post will be listed here." />
            ) : (
                <MyBatchesTable
                    batches={batches}
                    crops={crops}
                    verified={verified}
                    operator={{ name: session.user.name, email: session.user.email, farmName: session.user.farmName ?? "" }}
                />
            )}
        </PageContainer>
    )
}
