export function MindLogLogo({ className = "h-8 w-auto" }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 180 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            {/* Icon */}
            <rect x="2" y="2" width="36" height="36" rx="8" fill="url(#gradient)" />
            <path
                d="M14 12L20 20L14 28"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M26 12L20 20L26 28"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <circle cx="20" cy="20" r="2" fill="white" />

            {/* Text */}
            <text
                x="50"
                y="27"
                fontFamily="system-ui, -apple-system, sans-serif"
                fontSize="20"
                fontWeight="700"
                fill="currentColor"
                letterSpacing="-0.02em"
            >
                MindLog
            </text>

            {/* Gradient */}
            <defs>
                <linearGradient id="gradient" x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#6366f1" />
                    <stop offset="1" stopColor="#8b5cf6" />
                </linearGradient>
            </defs>
        </svg>
    );
}
