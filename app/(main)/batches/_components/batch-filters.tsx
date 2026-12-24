"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Search } from "lucide-react"
import { CROP_CATEGORIES, DISTRICTS, SORT_OPTIONS } from "@/lib/constants"

export function BatchFilters() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const search = searchParams.get("search") ?? ""
    const hasFilters = ["search", "category", "district", "sort"].some((key) => searchParams.get(key))

    const update = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString())
        if (value) params.set(key, value)
        else params.delete(key)
        params.delete("page")
        router.push(`/batches?${params.toString()}`, { scroll: false })
    }

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const formData = new FormData(event.currentTarget)
        update("search", String(formData.get("search") ?? "").trim())
    }

    return (
        <div className="surface-card grid gap-3 p-4 sm:grid-cols-3 lg:grid-cols-[minmax(0,1fr)_180px_180px_210px]">
            <form onSubmit={handleSubmit} role="search" className="flex gap-2 sm:col-span-3 lg:col-span-1">
                <input
                    key={search}
                    name="search"
                    type="search"
                    defaultValue={search}
                    aria-label="Search by batch title or crop name"
                    placeholder="Search title or crop"
                    className="input"
                />
                <button type="submit" className="btn btn-brand px-3.5" aria-label="Search">
                    <Search aria-hidden className="size-4" />
                </button>
            </form>
            <select
                aria-label="Crop category"
                value={searchParams.get("category") ?? ""}
                onChange={(event) => update("category", event.target.value)}
                className="input"
            >
                <option value="">All categories</option>
                {CROP_CATEGORIES.map((category) => (
                    <option key={category}>{category}</option>
                ))}
            </select>
            <select
                aria-label="District"
                value={searchParams.get("district") ?? ""}
                onChange={(event) => update("district", event.target.value)}
                className="input"
            >
                <option value="">All districts</option>
                {DISTRICTS.map((district) => (
                    <option key={district}>{district}</option>
                ))}
            </select>
            <select
                aria-label="Sort batches"
                value={searchParams.get("sort") ?? "newest"}
                onChange={(event) => update("sort", event.target.value)}
                className="input"
            >
                {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                ))}
            </select>
            {hasFilters ? (
                <button
                    type="button"
                    onClick={() => router.push("/batches", { scroll: false })}
                    className="justify-self-start text-sm font-semibold text-primary underline underline-offset-4 sm:col-span-3 lg:col-span-4"
                >
                    Clear all filters
                </button>
            ) : null}
        </div>
    )
}
