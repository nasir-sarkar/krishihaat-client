import type { Metadata } from "next"
import { Bricolage_Grotesque, Hind_Siliguri } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { LoginToast } from "@/components/shared/login-toast"
import { AppToaster } from "@/components/shared/app-toaster"
import { cn } from "@/lib/utils"

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" })

const body = Hind_Siliguri({
    subsets: ["latin", "bengali"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-body",
})

export const metadata: Metadata = {
    title: { default: "KrishiHaat | Pre-order the harvest", template: "%s | KrishiHaat" },
    description: "Pre-order an upcoming harvest by the kg, straight from verified farmer groups in Bangladesh.",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" suppressHydrationWarning className={cn("antialiased", display.variable, body.variable)}>
            <body>
                <ThemeProvider defaultTheme="light">
                    {children}
                    <AppToaster />
                    <LoginToast />
                </ThemeProvider>
            </body>
        </html>
    )
}
