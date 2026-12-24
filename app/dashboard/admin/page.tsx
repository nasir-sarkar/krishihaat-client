import { Banknote, Boxes, Tractor, Users } from "lucide-react"
import { PageContainer, PageHeader, StatGrid } from "@/components/dashboard/page-shell"
import { EmptyState } from "@/components/shared/empty-state"
import { getAdminStats } from "@/lib/api/stats"
import { formatTaka } from "@/lib/formatters"
import { RevenueChart } from "./_components/revenue-chart"

export default async function AdminOverviewPage() {
    const stats = await getAdminStats()

    return (
        <PageContainer>
            <PageHeader title="Overview Analytics" subtitle="The whole platform in numbers." />
            <StatGrid
                stats={[
                    { label: "Total Users", value: String(stats.totalUsers), icon: Users },
                    { label: "Total Operators", value: String(stats.totalOperators), note: `${stats.pendingOperators} waiting for verification`, icon: Tractor },
                    { label: "Total Batches", value: String(stats.totalBatches), icon: Boxes },
                    { label: "Total Revenue", value: formatTaka(stats.totalRevenue), icon: Banknote },
                ]}
            />
            <section className="surface-card mt-6 p-4 sm:p-6">
                <h2 className="text-lg font-bold">Revenue by crop category</h2>
                <p className="mb-4 text-sm text-muted-foreground">Valid payments only, in BDT.</p>
                {stats.revenueByCategory.length === 0 ? (
                    <EmptyState title="No revenue yet" description="The chart fills in after the first valid payment." />
                ) : (
                    <RevenueChart data={stats.revenueByCategory} />
                )}
            </section>
        </PageContainer>
    )
}
