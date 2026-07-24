"use client";

import { useState, useRef, useEffect } from "react";
import { Share2, Mail, MessageCircle, Link as LinkIcon, Check, X } from "lucide-react";

interface ShareMenuProps {
    url: string;
    title: string;
    description?: string;
}

export function ShareMenu({ url, title, description }: ShareMenuProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen]);

    const shareLinks = [
        {
            name: "Facebook",
            svg: (
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
            ),
            color: "hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-500/10",
            url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
        },
        {
            name: "Twitter",
            svg: (
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
            ),
            color: "hover:bg-sky-50 hover:text-sky-600 dark:hover:bg-sky-500/10",
            url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
        },
        {
            name: "LinkedIn",
            svg: (
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
            ),
            color: "hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-blue-500/10",
            url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
        },
        {
            name: "WhatsApp",
            icon: MessageCircle,
            color: "hover:bg-green-50 hover:text-green-600 dark:hover:bg-green-500/10",
            url: `https://wa.me/?text=${encodeURIComponent(title + " " + url)}`,
        },
        {
            name: "Email",
            icon: Mail,
            color: "hover:bg-zinc-100 hover:text-zinc-950 dark:hover:bg-zinc-800",
            url: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent((description || title) + "\n\n" + url)}`,
        },
    ];

    const handleShare = (shareUrl: string) => {
        window.open(shareUrl, "_blank", "noopener,noreferrer,width=600,height=600");
        setIsOpen(false);
    };

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => {
                setCopied(false);
                setIsOpen(false);
            }, 1500);
        } catch (err) {
            console.error("Erreur de copie:", err);
        }
    };

    const handleNativeShare = async () => {
        if (typeof navigator !== 'undefined' && 'share' in navigator) {
            try {
                await navigator.share({
                    title,
                    text: description || title,
                    url,
                });
                setIsOpen(false);
            } catch (err) {
                console.error("Erreur de partage:", err);
            }
        }
    };

    return (
        <div className="relative" ref={menuRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-1 rounded-full border border-zinc-200 px-2.5 py-1.5 text-sm text-zinc-500 transition hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white"
            >
                <Share2 className="h-4 w-4" />
                Partager
            </button>

            {isOpen && (
                <div className="absolute bottom-full right-0 mb-2 w-64 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-900 animate-in fade-in slide-in-from-bottom-2 duration-200">
                    <div className="border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
                        <div className="flex items-center justify-between">
                            <p className="font-semibold text-zinc-950 dark:text-white">Partager</p>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="rounded-lg p-1 transition hover:bg-zinc-100 dark:hover:bg-zinc-800"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                    </div>

                    <div className="p-2">
                        {/* Native Share (mobile) */}
                        {typeof navigator !== 'undefined' && 'share' in navigator && (
                            <button
                                onClick={handleNativeShare}
                                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-zinc-100 dark:hover:bg-zinc-800"
                            >
                                <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                                    <Share2 className="h-4 w-4" />
                                </div>
                                <span className="text-sm font-medium text-zinc-950 dark:text-white">Partage système</span>
                            </button>
                        )}

                        {/* Social Networks */}
                        {shareLinks.map((platform) => {
                            const Icon = platform.icon;
                            return (
                                <button
                                    key={platform.name}
                                    onClick={() => handleShare(platform.url)}
                                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${platform.color}`}
                                >
                                    <div className="rounded-lg bg-zinc-100 p-2 dark:bg-zinc-800">
                                        {platform.svg || (Icon && <Icon className="h-4 w-4" />)}
                                    </div>
                                    <span className="text-sm font-medium text-zinc-950 dark:text-white">{platform.name}</span>
                                </button>
                            );
                        })}

                        {/* Copy Link */}
                        <button
                            onClick={handleCopyLink}
                            disabled={copied}
                            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50"
                        >
                            <div className="rounded-lg bg-zinc-100 p-2 dark:bg-zinc-800">
                                {copied ? (
                                    <Check className="h-4 w-4 text-green-600" />
                                ) : (
                                    <LinkIcon className="h-4 w-4" />
                                )}
                            </div>
                            <span className="text-sm font-medium text-zinc-950 dark:text-white">
                                {copied ? "Lien copié !" : "Copier le lien"}
                            </span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
