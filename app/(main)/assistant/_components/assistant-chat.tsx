"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { SendHorizontal } from "lucide-react"
import { toast } from "sonner"
import { askAssistant, type ChatMessage } from "@/lib/actions/ai"
import { formatDate, formatKg, formatTaka } from "@/lib/formatters"
import { cn } from "@/lib/utils"

const SUGGESTIONS = [
    "I need 10 kg of good mango in Dhaka this month",
    "Which aromatic rice can I pre-order now?",
    "What is being harvested soonest?",
]

export function AssistantChat() {
    const [messages, setMessages] = useState<ChatMessage[]>([])
    const [input, setInput] = useState("")
    const [thinking, setThinking] = useState(false)
    const [error, setError] = useState("")
    const listRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" })
    }, [messages, thinking, error])

    const send = async (text: string) => {
        const message = text.trim()
        if (!message || thinking) return

        const history = messages.map((item) => ({ role: item.role, text: item.text }))
        setMessages((prev) => [...prev, { role: "user", text: message }])
        setInput("")
        setError("")
        setThinking(true)

        const result = await askAssistant(message, history)
        setThinking(false)

        if (!result.ok) {
            setError(result.message)
            setInput(message)
            setMessages((prev) => prev.slice(0, -1))
            toast.error(result.message)
            return
        }
        setMessages((prev) => [...prev, { role: "assistant", text: result.data.reply, batches: result.data.batches }])
    }

    return (
        <div className="surface-card flex h-[65vh] min-h-[460px] flex-col overflow-hidden">
            <div ref={listRef} aria-live="polite" className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
                {messages.length === 0 ? (
                    <div>
                        <p className="font-semibold">Ask about what you want to buy. For example:</p>
                        <div className="mt-3 flex flex-col items-start gap-2">
                            {SUGGESTIONS.map((suggestion) => (
                                <button key={suggestion} type="button" onClick={() => send(suggestion)} className="rounded-md border border-input px-3 py-2 text-left text-sm hover:bg-muted">
                                    {suggestion}
                                </button>
                            ))}
                        </div>
                    </div>
                ) : null}

                {messages.map((message, index) => (
                    <div key={index} className={cn("flex flex-col gap-2", message.role === "user" ? "items-end" : "items-start")}>
                        <p className={cn("max-w-[85%] rounded-lg px-4 py-2.5 whitespace-pre-line", message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted")}>
                            {message.text}
                        </p>
                        {message.batches?.length ? (
                            <ul className="w-full max-w-md space-y-2">
                                {message.batches.map((batch) => (
                                    <li key={batch._id}>
                                        <Link href={`/batches/${batch._id}`} className="surface-card flex gap-3 p-2.5 hover:border-primary">
                                            <img src={batch.image} alt="" className="size-16 shrink-0 rounded-md object-cover" />
                                            <span className="min-w-0">
                                                <span className="block truncate font-semibold">{batch.title}</span>
                                                <span className="block text-sm text-muted-foreground">
                                                    {formatTaka(batch.pricePerKg)} per kg, {formatKg(batch.availableKg)} left
                                                </span>
                                                <span className="block text-sm text-muted-foreground">Harvest {formatDate(batch.harvestDate)}</span>
                                            </span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        ) : null}
                    </div>
                ))}

                {thinking ? (
                    <div role="status" className="flex w-fit items-center gap-1.5 rounded-lg bg-muted px-4 py-3">
                        <span className="sr-only">The assistant is thinking</span>
                        {[0, 1, 2].map((dot) => (
                            <span key={dot} className="size-2 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: `${dot * 120}ms` }} />
                        ))}
                    </div>
                ) : null}

                {error ? (
                    <p role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                        {error}
                    </p>
                ) : null}
            </div>

            <form
                onSubmit={(event) => {
                    event.preventDefault()
                    send(input)
                }}
                className="flex gap-2 border-t border-border p-3"
            >
                <input value={input} onChange={(event) => setInput(event.target.value)} maxLength={500} aria-label="Your question" placeholder="Type your question" className="input" />
                <button type="submit" disabled={thinking || !input.trim()} aria-label="Send" className="btn btn-brand px-4">
                    <SendHorizontal aria-hidden className="size-4" />
                </button>
            </form>
        </div>
    )
}
