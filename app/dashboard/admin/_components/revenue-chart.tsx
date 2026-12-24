"use client"

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { formatTaka } from "@/lib/formatters"

export function RevenueChart({ data }: { data: { category: string; revenue: number }[] }) {
    return (
        <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} layout="vertical" margin={{ left: 8, right: 24 }}>
                    <CartesianGrid horizontal={false} stroke="var(--border)" />
                    <XAxis type="number" tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} tickFormatter={(value: number) => value.toLocaleString("en-IN")} />
                    <YAxis type="category" dataKey="category" width={104} tick={{ fill: "var(--foreground)", fontSize: 13 }} />
                    <Tooltip
                        cursor={{ fill: "var(--muted)" }}
                        formatter={(value) => [formatTaka(Number(value)), "Revenue"]}
                        contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--popover-foreground)" }}
                    />
                    <Bar dataKey="revenue" fill="var(--primary)" radius={[0, 4, 4, 0]} maxBarSize={34} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}
