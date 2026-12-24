"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, ShoppingBasket, Tractor } from "lucide-react"
import { FcGoogle } from "react-icons/fc"
import { toast } from "sonner"

import { cn } from "@/lib/utils"
import { Field } from "@/components/shared/field"
import { ImageUpload } from "@/components/shared/image-upload"
import { signIn, signUp } from "@/lib/auth-client"
import { BANGLADESHI_PHONE, DISTRICTS } from "@/lib/constants"

export type AuthMode = "login" | "register"

type AccountType = "user" | "operator"

type AuthFormData = {
    name: string
    email: string
    password: string
    phone: string
    district: string
    farmName: string
    image: string
    role: AccountType
}

type FormErrors = Partial<Record<keyof AuthFormData, string>>

const ACCOUNT_TYPES: { value: AccountType; label: string; icon: typeof Tractor }[] = [
    { value: "user", label: "User (Buyer)", icon: ShoppingBasket },
    { value: "operator", label: "Operator (Farmer group)", icon: Tractor },
]

const passwordError = (password: string) => {
    if (password.length < 6) return "Use at least 6 characters"
    if (!/[A-Z]/.test(password)) return "Add at least one uppercase letter"
    if (!/[a-z]/.test(password)) return "Add at least one lowercase letter"
    return undefined
}

export function AuthForm({ mode, redirectTo }: { mode: AuthMode; redirectTo: string }) {
    const isRegister = mode === "register"
    const router = useRouter()
    const [values, setValues] = React.useState<AuthFormData>({
        name: "",
        email: "",
        password: "",
        phone: "",
        district: "",
        farmName: "",
        image: "",
        role: "user",
    })
    const [errors, setErrors] = React.useState<FormErrors>({})
    const [showPassword, setShowPassword] = React.useState(false)
    const [submitting, setSubmitting] = React.useState(false)
    const [uploading, setUploading] = React.useState(false)

    const setField = (field: keyof AuthFormData, value: string) => {
        setValues((prev) => ({ ...prev, [field]: value }))
        setErrors((prev) => ({
            ...prev,
            [field]: field === "password" && isRegister && value ? passwordError(value) : undefined,
        }))
    }

    const validate = () => {
        const next: FormErrors = {}
        if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) next.email = "Enter a valid email address"
        if (!values.password) next.password = "Enter your password"
        if (isRegister) {
            next.password = passwordError(values.password)
            if (values.name.trim().length < 2) next.name = "Enter your full name"
            if (!BANGLADESHI_PHONE.test(values.phone.trim())) next.phone = "Enter a mobile number like 01712345678"
            if (!values.district) next.district = "Choose your district"
            if (values.role === "operator" && !values.farmName.trim()) next.farmName = "Enter your farm or group name"
        }
        setErrors(next)
        return !Object.values(next).some(Boolean)
    }

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        if (!validate()) return
        setSubmitting(true)
        sessionStorage.removeItem("google-login")

        const { error } = isRegister
            ? await signUp.email({
                name: values.name.trim(),
                email: values.email.trim(),
                password: values.password,
                phone: values.phone.trim(),
                district: values.district,
                role: values.role,
                farmName: values.role === "operator" ? values.farmName.trim() : "",
                image: values.image || undefined,
            })
            : await signIn.email({ email: values.email.trim(), password: values.password })

        if (error) {
            toast.error(error.message || (isRegister ? "Registration failed" : "Wrong email or password"))
            setSubmitting(false)
            return
        }

        toast.success(isRegister ? "Account created" : "Logged in")
        router.push(isRegister ? `/dashboard/${values.role}` : redirectTo)
        router.refresh()
    }

    const handleGoogle = async () => {
        sessionStorage.setItem("google-login", "1")
        const { error } = await signIn.social({ provider: "google", callbackURL: redirectTo })
        if (error) {
            sessionStorage.removeItem("google-login")
            toast.error(error.message || "Google login failed")
        }
    }

    return (
        <div className="surface-card p-6 sm:p-8">
            <h1 className="page-title">{isRegister ? "Create your account" : "Log in"}</h1>
            <p className="mt-2 text-muted-foreground">
                {isRegister ? "Buy a harvest or sell one. Choose your account type first." : "Welcome back to KrishiHaat."}
            </p>

            {!isRegister ? (
                <>
                    <button type="button" onClick={handleGoogle} className="btn btn-outline mt-6 w-full">
                        <FcGoogle aria-hidden className="size-5" />
                        Continue with Google
                    </button>
                    <div className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
                        <span className="h-px flex-1 bg-border" />
                        or use your email
                        <span className="h-px flex-1 bg-border" />
                    </div>
                </>
            ) : null}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                {isRegister ? (
                    <fieldset>
                        <legend className="mb-1.5 text-sm font-semibold">Account Type</legend>
                        <div className="grid gap-2 sm:grid-cols-2">
                            {ACCOUNT_TYPES.map((type) => (
                                <label
                                    key={type.value}
                                    className={cn(
                                        "flex cursor-pointer items-center gap-2.5 rounded-md border p-3 text-sm font-semibold focus-within:outline-2 focus-within:outline-ring",
                                        values.role === type.value ? "border-primary bg-primary/10" : "border-input",
                                    )}
                                >
                                    <input type="radio" name="role" value={type.value} checked={values.role === type.value} onChange={() => setField("role", type.value)} className="sr-only" />
                                    <type.icon aria-hidden className="size-5 shrink-0" />
                                    {type.label}
                                </label>
                            ))}
                        </div>
                    </fieldset>
                ) : null}

                {isRegister ? (
                    <Field label="Full Name" htmlFor="name" error={errors.name}>
                        <input id="name" autoComplete="name" value={values.name} onChange={(event) => setField("name", event.target.value)} aria-invalid={Boolean(errors.name)} className="input" />
                    </Field>
                ) : null}

                {isRegister && values.role === "operator" ? (
                    <Field label="Farm / Group Name" htmlFor="farmName" error={errors.farmName}>
                        <input id="farmName" value={values.farmName} onChange={(event) => setField("farmName", event.target.value)} aria-invalid={Boolean(errors.farmName)} placeholder="Barind Mango Growers" className="input" />
                    </Field>
                ) : null}

                <Field label="Email" htmlFor="email" error={errors.email}>
                    <input id="email" type="email" autoComplete="email" value={values.email} onChange={(event) => setField("email", event.target.value)} aria-invalid={Boolean(errors.email)} placeholder="you@example.com" className="input" />
                </Field>

                <Field label="Password" htmlFor="password" error={errors.password} hint={isRegister ? "6+ characters with upper and lowercase letters" : undefined}>
                    <div className="relative">
                        <input id="password" type={showPassword ? "text" : "password"} autoComplete={isRegister ? "new-password" : "current-password"} value={values.password} onChange={(event) => setField("password", event.target.value)} aria-invalid={Boolean(errors.password)} className="input pr-11" />
                        <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute top-1/2 right-1.5 -translate-y-1/2 rounded p-2 text-muted-foreground hover:text-foreground">
                            {showPassword ? <EyeOff aria-hidden className="size-4" /> : <Eye aria-hidden className="size-4" />}
                        </button>
                    </div>
                </Field>

                {isRegister ? (
                    <>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field label="Phone" htmlFor="phone" error={errors.phone}>
                                <input id="phone" type="tel" autoComplete="tel" value={values.phone} onChange={(event) => setField("phone", event.target.value)} aria-invalid={Boolean(errors.phone)} placeholder="01712345678" className="input" />
                            </Field>
                            <Field label="District" htmlFor="district" error={errors.district}>
                                <select id="district" value={values.district} onChange={(event) => setField("district", event.target.value)} aria-invalid={Boolean(errors.district)} className="input">
                                    <option value="">Select district</option>
                                    {DISTRICTS.map((district) => (
                                        <option key={district}>{district}</option>
                                    ))}
                                </select>
                            </Field>
                        </div>
                        <Field label="Profile photo (optional)" htmlFor="image">
                            <ImageUpload id="image" value={values.image} onChange={(url) => setValues((prev) => ({ ...prev, image: url }))} onUploadingChange={setUploading} />
                        </Field>
                    </>
                ) : null}

                <button type="submit" disabled={submitting || uploading} className="btn btn-brand w-full">
                    {submitting ? "Please wait" : isRegister ? "Register" : "Login"}
                </button>
            </form>

            <p className="mt-6 text-center">
                {isRegister ? "Already have an account?" : "New to KrishiHaat?"}{" "}
                <Link href={isRegister ? "/login" : `/register`} className="font-semibold text-primary underline underline-offset-4">
                    {isRegister ? "Login" : "Create an account"}
                </Link>
            </p>
        </div>
    )
}
