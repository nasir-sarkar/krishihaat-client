export function FieldIllustration({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 480 240" role="img" aria-label="An empty field with a wooden signpost" className={className}>
            <circle cx="384" cy="62" r="30" fill="var(--mango)" />
            <path d="M0 160 Q120 112 250 150 T480 140 V240 H0 Z" fill="var(--primary)" opacity="0.28" />
            <path d="M0 184 Q140 150 280 178 T480 176 V240 H0 Z" fill="var(--primary)" opacity="0.55" />
            <path d="M0 206 Q200 184 480 204 V240 H0 Z" fill="var(--primary)" />
            <g stroke="var(--background)" strokeWidth="3" fill="none" opacity="0.5">
                <path d="M60 240 Q150 214 214 196" />
                <path d="M170 240 Q215 214 250 196" />
                <path d="M300 240 Q292 214 284 196" />
                <path d="M410 240 Q360 214 320 197" />
            </g>
            <rect x="141" y="92" width="10" height="104" rx="2" fill="#7a5230" />
            <path d="M96 96 H190 L208 112 L190 128 H96 Z" fill="#a9743f" />
            <text x="146" y="118" textAnchor="middle" fontSize="18" fontWeight="700" fill="#fff8ea">404</text>
            <g stroke="var(--mango)" strokeWidth="3" strokeLinecap="round" fill="none">
                <path d="M112 196 q-4 -18 -14 -24 M112 196 q0 -20 4 -28 M112 196 q6 -14 16 -18" />
                <path d="M362 190 q-4 -18 -14 -24 M362 190 q0 -20 4 -28 M362 190 q6 -14 16 -18" />
            </g>
        </svg>
    )
}
