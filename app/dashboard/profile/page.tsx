import { PageContainer, PageHeader } from "@/components/dashboard/page-shell"
import { requireRole } from "@/lib/core/server"
import { toUserRole } from "@/lib/types/users"
import { ProfileForm } from "./_components/profile-form"

export default async function ProfilePage() {
    const { user } = await requireRole()

    return (
        <PageContainer className="max-w-3xl">
            <PageHeader title="Profile" subtitle="Keep your contact and delivery details current." />
            <ProfileForm
                email={user.email}
                role={toUserRole(user.role)}
                initial={{
                    name: user.name,
                    image: user.image ?? "",
                    phone: user.phone ?? "",
                    district: user.district ?? "",
                    address: user.address ?? "",
                    farmName: user.farmName ?? "",
                }}
            />
        </PageContainer>
    )
}
