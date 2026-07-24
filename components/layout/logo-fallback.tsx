"use client";

import { useState } from "react";
import Image from "next/image";

export function LogoWithFallback() {
    const [imageError, setImageError] = useState(false);

    if (imageError) {
        // Fallback SVG si le PNG n'existe pas
        return (
            <div className="flex items-center gap-2">
                <div className="rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 p-1.5">
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M6 4L10 10L6 16"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M14 4L10 10L14 16"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <circle cx="10" cy="10" r="1.5" fill="white" />
                    </svg>
                </div>
                <span className="text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                    MindLog
                </span>
            </div>
        );
    }

    return (
        <Image
            src="/logo.png?v=2"
            alt="MindLog"
            width={44}
            height={44}
            className="h-11 w-11 object-contain rounded-xl"
            priority
            unoptimized
            onError={() => setImageError(true)}
        />
    );
}
