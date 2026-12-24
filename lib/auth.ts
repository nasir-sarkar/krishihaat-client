import { betterAuth } from "better-auth"
import { APIError, createAuthMiddleware } from "better-auth/api"
import { nextCookies } from "better-auth/next-js"
import { jwt } from "better-auth/plugins"
import { MongoClient } from "mongodb"
import { mongodbAdapter } from "@better-auth/mongo-adapter"

const client = new MongoClient(process.env.BETTER_AUTH_DB_URI || "mongodb://127.0.0.1:27017")
const db = client.db(process.env.DB_NAME || "krishihaatdb")

const baseURL = process.env.BETTER_AUTH_URL || "http://localhost:3000"

export const auth = betterAuth({
    baseURL,
    emailAndPassword: {
        enabled: true,
        minPasswordLength: 6,
    },
    user: {
        additionalFields: {
            role: {
                type: "string",
                input: true,
                required: false,
                defaultValue: "user",
            },
            phone: { type: "string", input: true, required: false },
            district: { type: "string", input: true, required: false },
            address: { type: "string", input: true, required: false },
            farmName: { type: "string", input: true, required: false },
            isVerified: { type: "boolean", input: false, required: false, defaultValue: false },
        },
    },
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        },
    },
    hooks: {
        before: createAuthMiddleware(async (ctx) => {
            if (ctx.path === "/sign-up/email") {
                const password = String(ctx.body?.password || "")
                if (!/[a-z]/.test(password) || !/[A-Z]/.test(password)) {
                    throw new APIError("BAD_REQUEST", {
                        message: "Password needs at least one uppercase and one lowercase letter",
                    })
                }
                if (ctx.body?.role === "operator" && !String(ctx.body?.farmName || "").trim()) {
                    throw new APIError("BAD_REQUEST", { message: "Farm or group name is required" })
                }
            }
            if (ctx.path === "/update-user" && (ctx.body?.role !== undefined || ctx.body?.isVerified !== undefined)) {
                throw new APIError("FORBIDDEN", { message: "Role and verification cannot be changed here" })
            }
        }),
    },
    databaseHooks: {
        user: {
            create: {
                before: async (user) => {
                    const requested = (user as { role?: string }).role
                    return {
                        data: {
                            ...user,
                            role: requested === "operator" ? "operator" : "user",
                            isVerified: false,
                        },
                    }
                },
            },
        },
    },
    database: mongodbAdapter(db, {
        client,
        transaction: false,
    }),
    plugins: [
        jwt({
            jwt: {
                issuer: baseURL,
                audience: baseURL,
                expirationTime: "15m",
                definePayload: ({ user }) => ({ email: user.email }),
            },
        }),
        nextCookies(),
    ],
})
