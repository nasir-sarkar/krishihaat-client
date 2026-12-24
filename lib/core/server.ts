import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { toUserRole, type UserRole } from "@/lib/types/users"

export const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export const getSession = async () => {
    "use server";
    const session = await auth.api.getSession({
        headers: await headers()
    })
    return session;
}

export const getToken = async () => {
    const session = await getSession();
    if (!session) {
        redirect("/login");
    }
    const { token } = await auth.api.getToken({
        headers: await headers()
    })
    return token;
}

export const publicFetch = async (path: string) => {
    return fetch(`${BASE_URL}${path}`, { cache: "no-store" })
}

export const authFetch = async (path: string) => {
    const token = await getToken();
    const res = await fetch(`${BASE_URL}${path}`, {
        cache: "no-store",
        headers: {
            authorization: `Bearer ${token}`
        }
    })
    if (res.status === 401 || res.status === 403) {
        redirect("/unauthorized");
    }
    if (!res.ok) {
        throw new Error("Could not load data from the server");
    }
    return res;
}

export type ActionResult<T = unknown> =
    | { ok: true; data: T }
    | { ok: false; message: string }

export const protectedMutation = async <T = unknown>(path: string, method: string, data?: unknown): Promise<ActionResult<T>> => {
    const token = await getToken();
    try {
        const res = await fetch(`${BASE_URL}${path}`, {
            method: method,
            headers: {
                'content-type': 'application/json',
                authorization: `Bearer ${token}`
            },
            body: data ? JSON.stringify(data) : null
        })
        const result = await res.json();
        if (!res.ok) {
            return { ok: false, message: result.message || "Request failed" };
        }
        return { ok: true, data: result as T };
    } catch {
        return { ok: false, message: "Could not reach the server. Please try again." };
    }
}

export const requireRole = async (role?: UserRole) => {
    const session = await getSession();
    if (!session) {
        redirect("/login");
    }
    if (role && toUserRole(session.user.role) !== role) {
        redirect("/unauthorized");
    }
    return session;
}
