'use server'
import { protectedMutation } from "@/lib/core/server"
import type { Batch } from "@/lib/types/batches"

export type ChatMessage = {
    role: "user" | "assistant"
    text: string
    batches?: Batch[]
}

export const askAssistant = async (message: string, history: { role: string; text: string }[]) =>
    protectedMutation<{ reply: string; batches: Batch[] }>("/api/ai/assistant", "POST", { message, history })
