"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Menu, Search, Sparkles, SunMedium, MoonStar, X } from "lucide-react";
import { useAuth } from "@/src/contexts/auth-context";

const links = [
    { label: "Accueil", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: "Catégories", href: "/categories" },
    { label: "Dashboard", href: "/dashboard" },
];

export function SiteHeader() {
    const router = useRouter();
    const pathname = usePathname();
    const { theme, resolvedTheme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        setIsMenuOpen(false);
    }, [pathname]);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setIsMenuOpen(false);
            }
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const { user, logout } = useAuth();

    const handleSearch = () => {
        setIsMenuOpen(false);
        router.push("/search");
    };

    const handleLogout = async () => {
        const confirmed = window.confirm("Êtes-vous sûr de vouloir vous déconnecter ?");
        if (!confirmed) {
            return;
        }

        try {
            await logout();
            setIsMenuOpen(false);
            router.push("/");
        } catch (error) {
            console.error("Erreur lors de la déconnexion", error);
        }
    };

    return (
        <>
            <header className="sticky top-0 z-[60] border-b border-zinc-200/80 bg-white/95 dark:border-zinc-800 dark:bg-zinc-950/95">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
                    <Link href="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight" onClick={() => setIsMenuOpen(false)}>
                        <div className="rounded-xl bg-indigo-600 p-2 text-white">
                            <Sparkles className="h-4 w-4" />
                        </div>
                        <span>MindLog</span>
                    </Link>

                    <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-600 md:flex dark:text-zinc-300">
                        {links.map((link) => (
                            <Link key={link.href} href={link.href} className="transition hover:text-zinc-950 dark:hover:text-white">
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={handleSearch}
                            aria-label="Rechercher"
                            className="rounded-full border border-zinc-200 p-2 text-zinc-600 transition hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
                        >
                            <Search className="h-4 w-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                            aria-label="Changer le thème"
                            className="rounded-full border border-zinc-200 p-2 text-zinc-600 transition hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
                        >
                            {mounted ? (resolvedTheme === "dark" ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />) : <SunMedium className="h-4 w-4 opacity-0" />}
                        </button>
                        {user ? (
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="rounded-full border border-rose-600 px-4 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50 dark:border-rose-500 dark:text-rose-400 dark:hover:bg-rose-950/50 md:text-base"
                            >
                                Se déconnecter
                            </button>
                        ) : null}
                        <button
                            type="button"
                            aria-label="Ouvrir le menu"
                            onClick={() => setIsMenuOpen((value) => !value)}
                            className="rounded-full border border-zinc-200 p-2 text-zinc-600 md:hidden dark:border-zinc-800 dark:text-zinc-300"
                        >
                            {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                        </button>
                    </div>
                </div>
            </header>

            {isMenuOpen ? (
                <div className="fixed inset-x-0 top-[73px] z-[55] border-b border-zinc-200 bg-white/95 px-4 py-4 shadow-sm md:hidden dark:border-zinc-800 dark:bg-zinc-950/95">
                    <div className="mx-auto flex max-w-7xl flex-col gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-300">
                        {links.map((link) => (
                            <Link key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)} className="rounded-2xl px-3 py-2 transition hover:bg-zinc-100 hover:text-zinc-950 dark:hover:bg-zinc-900 dark:hover:text-white">
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            ) : null}
        </>
    );
}
