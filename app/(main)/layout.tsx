import { SiteFooter } from "@/components/site-footer"
import { SiteNavbar } from "@/components/site-navbar"

const MainLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="flex min-h-dvh flex-col">
            <SiteNavbar />
            <main className="flex-1">{children}</main>
            <SiteFooter />
        </div>
    )
}

export default MainLayout
