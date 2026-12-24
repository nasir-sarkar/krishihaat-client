import { PageContainer } from "@/components/dashboard/page-shell"
import { getCrops } from "@/lib/api/crops"
import { CropsManager } from "./_components/crops-manager"

export default async function AdminCropsPage() {
    const crops = await getCrops()

    return (
        <PageContainer>
            <CropsManager crops={crops} />
        </PageContainer>
    )
}
