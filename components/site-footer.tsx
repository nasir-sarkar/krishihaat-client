import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"
import { FaFacebookF, FaInstagram, FaXTwitter, FaYoutube } from "react-icons/fa6"
import { Logo } from "@/components/shared/logo"
import { CROP_CATEGORIES } from "@/lib/constants"

const QUICK_LINKS = [
    { label: "Harvest Batches", href: "/batches" },
    { label: "AI Assistant", href: "/assistant" },
    { label: "How it works", href: "/about" },
    { label: "Sell your harvest", href: "/register" },
]

const SOCIAL_LINKS = [
    { label: "Facebook", href: "https://www.facebook.com", icon: FaFacebookF },
    { label: "X", href: "https://x.com", icon: FaXTwitter },
    { label: "Instagram", href: "https://www.instagram.com", icon: FaInstagram },
    { label: "YouTube", href: "https://www.youtube.com", icon: FaYoutube },
]

export function SiteFooter() {
    return (
        <footer className="mt-20 bg-field text-field-foreground">
            <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
                <div>
                    <Logo />
                    <p className="mt-4 max-w-xs leading-relaxed opacity-75">
                        Order the harvest before it is picked, and pay the people who grew it.
                    </p>
                    <ul className="mt-5 flex gap-2">
                        {SOCIAL_LINKS.map((social) => (
                            <li key={social.label}>
                                <a
                                    href={social.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={social.label}
                                    className="flex size-10 items-center justify-center rounded-md border border-white/20 transition-colors hover:bg-white/10"
                                >
                                    <social.icon aria-hidden className="size-4" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h2 className="text-base font-bold">Quick links</h2>
                    <ul className="mt-4 space-y-2.5">
                        {QUICK_LINKS.map((link) => (
                            <li key={link.href}>
                                <Link href={link.href} className="opacity-75 hover:underline hover:opacity-100">
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h2 className="text-base font-bold">Crop categories</h2>
                    <ul className="mt-4 space-y-2.5">
                        {CROP_CATEGORIES.map((category) => (
                            <li key={category}>
                                <Link
                                    href={`/batches?category=${encodeURIComponent(category)}`}
                                    className="opacity-75 hover:underline hover:opacity-100"
                                >
                                    {category}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h2 className="text-base font-bold">Contact</h2>
                    <ul className="mt-4 space-y-3 opacity-80">
                        <li className="flex gap-3">
                            <Mail aria-hidden className="mt-1 size-4 shrink-0" />
                            <a href="mailto:hello@krishihaat.com" className="hover:underline">hello@krishihaat.com</a>
                        </li>
                        <li className="flex gap-3">
                            <Phone aria-hidden className="mt-1 size-4 shrink-0" />
                            <a href="tel:+8801700000000" className="hover:underline">+880 1700-000000</a>
                        </li>
                        <li className="flex gap-3">
                            <MapPin aria-hidden className="mt-1 size-4 shrink-0" />
                            <span>Karwan Bazar, Tejgaon, Dhaka 1215</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-white/15">
                <p className="container-page py-5 text-sm opacity-70">
                    © {new Date().getFullYear()} KrishiHaat. All rights reserved.
                </p>
            </div>
        </footer>
    )
}
