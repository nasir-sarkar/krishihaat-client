"use client"

import Link from "next/link"
import { motion } from "motion/react"

const HERO_PHOTO = "https://images.unsplash.com/photo-1728895604559-a4e16081504e?auto=format&fit=crop&w=1800&q=75"

export function HeroSection() {
    return (
        <section className="relative isolate flex min-h-[520px] items-end overflow-hidden bg-field lg:min-h-[600px]">
            <motion.img
                src={HERO_PHOTO}
                alt="Ripe paddy ready for harvest"
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.4, ease: "easeOut" }}
                className="absolute inset-0 -z-10 size-full object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-[#0b1a11]/45" />
            <div className="container-page">
                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.15 }}
                    className="max-w-2xl rounded-t-lg bg-background px-6 pt-8 pb-10 sm:px-10"
                >
                    <h1 className="text-4xl leading-[1.08] font-bold sm:text-5xl">
                        Pre-order this season&apos;s harvest, straight from the farmer
                    </h1>
                    <p className="lead mt-4">
                        Choose a harvest that is still on the tree or in the field, book the kilos you want, and receive it
                        after it is picked.
                    </p>
                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                        <Link href="/batches" className="btn btn-brand">Browse Harvests</Link>
                        <Link href="/register" className="btn btn-outline">Sell Your Harvest</Link>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
