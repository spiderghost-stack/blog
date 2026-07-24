"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BarChart3, FileText, MessageCircle, Sparkles, UserRound, Settings, PlusCircle, PencilLine, Trash2, AlertTriangle, Loader2 } from "lucide-react";
import { getPostsByAuthor, deletePost, getUserProfile } from "@/src/lib/firebase/firestore";
import { useAuth } from "@/src/contexts/auth-context";
import { useToast } from "@/src/contexts/toast-context";
import type { Post } from "@/src/types";

export default function DashboardPage() {
    const { user } = useAuth();
    const toast = useToast();
    const [posts, setPosts] = useState<Post[]>([]);
    const [bio, setBio] = useState("");
    const [loading, setLoading] = useState(true);
    const [deleteConfirm, setDeleteConfirm] = useState<{ show: boolean; postId: string; postTitle: string } | null>(null);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        if (user) {
            Promise.all([
                getPostsByAuthor(user.uid),
                getUserProfile(user.uid)
            ]).then(([postsData, profileData]) => {
                setPosts(postsData as any);
                if (profileData && profileData.bio) {
                    setBio(profileData.bio);
                }
                setLoading(false);
            });
        } else {
            setLoading(false);
        }
    }, [user]);

    const handleDeleteClick = (postId: string, postTitle: string) => {
        setDeleteConfirm({ show: true, postId, postTitle });
    };

    const handleDeleteConfirm = async () => {
        if (!deleteConfirm) return;

        setDeleting(true);
        try {
            await deletePost(deleteConfirm.postId);
            setPosts((prev) => prev.filter((p) => p.id !== deleteConfirm.postId));
            toast.success("Article supprimé", `"${deleteConfirm.postTitle}" a été supprimé définitivement`);
            setDeleteConfirm(null);
        } catch (error) {
            console.error("Erreur de suppression:", error);
            toast.error("Échec de la suppression", "Impossible de supprimer l'article. Veuillez réessayer.");
        } finally {
            setDeleting(false);
        }
    };

    const handleDeleteCancel = () => {
        setDeleteConfirm(null);
    };

    const stats = [
        { label: "Articles", value: posts.length, icon: FileText },
        { label: "Vues", value: posts.reduce((acc, post) => acc + (post.views || 0), 0), icon: BarChart3 },
        { label: "Likes", value: posts.reduce((acc, post) => acc + (post.likes || 0), 0), icon: Sparkles },
        { label: "Commentaires", value: posts.reduce((acc, post) => acc + (post.commentsCount || 0), 0), icon: MessageCircle },
    ];
    return (
        <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-10 px-5 py-12 sm:px-6 lg:px-8">
            <section className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-600">Dashboard</p>
                <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
                    Gérez votre espace auteur
                </h1>
                <p className="max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
                    Suivez vos performances, publiez vos idées et administrez votre contenu depuis un seul endroit.
                </p>
            </section>

            <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.label} className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-zinc-500 dark:text-zinc-400">{stat.label}</p>
                                <div className="rounded-2xl bg-indigo-50 p-2 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
                                    <Icon className="h-5 w-5" />
                                </div>
                            </div>
                            <p className="mt-4 text-3xl font-semibold text-zinc-950 dark:text-white">{stat.value}</p>
                        </div>
                    );
                })}
            </section>

            <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="space-y-4 rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-semibold text-zinc-950 dark:text-white">Mes articles</h2>
                        <Link href="/dashboard/new" className="flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700">
                            <PlusCircle className="h-4 w-4" />
                            Nouvel article
                        </Link>
                    </div>
                    <div className="space-y-3">
                        {loading ? (
                            <p className="text-zinc-500 text-sm">Chargement de vos articles...</p>
                        ) : posts.length > 0 ? (
                            posts.map((post) => (
                                <div key={post.id} className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
                                    <div>
                                        <p className="font-semibold text-zinc-950 dark:text-white">{post.title}</p>
                                        <p className="text-sm text-zinc-500 dark:text-zinc-400">{post.status} · {post.category}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <Link
                                            href={`/dashboard/edit/${post.id}`}
                                            aria-label={`Modifier ${post.title}`}
                                            className="rounded-full border border-zinc-200 p-2 text-zinc-600 transition hover:border-indigo-500 hover:text-indigo-600 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
                                        >
                                            <PencilLine className="h-4 w-4" />
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => handleDeleteClick(post.id, post.title)}
                                            aria-label={`Supprimer ${post.title}`}
                                            className="rounded-full border border-zinc-200 p-2 text-zinc-600 transition hover:border-rose-500 hover:text-rose-600 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-rose-500 dark:hover:text-rose-400"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-zinc-500 text-sm">Vous n'avez pas encore d'articles.</p>
                        )}
                    </div>
                </div>

                <div className="space-y-4 rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-semibold text-zinc-950 dark:text-white">Profil</h2>
                        <Link href="/dashboard/settings" className="rounded-full border border-zinc-200 p-2 text-zinc-600 transition hover:border-indigo-500 hover:text-indigo-600 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400">
                            <Settings className="h-4 w-4" />
                        </Link>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
                                <UserRound className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="font-semibold text-zinc-950 dark:text-white">{user?.displayName || "Auteur Inconnu"}</p>
                                <p className="text-sm text-zinc-500 dark:text-zinc-400">Auteur</p>
                            </div>
                        </div>
                        {bio ? (
                            <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                                {bio}
                            </p>
                        ) : (
                            <div className="rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-4 text-center dark:border-zinc-700 dark:bg-zinc-950">
                                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                    Vous n’avez pas encore de bio.{" "}
                                    <Link href="/dashboard/settings" className="font-medium text-indigo-600 hover:underline">
                                        Ajoutez-en une
                                    </Link>
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Popup de confirmation de suppression */}
            {deleteConfirm?.show && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div
                        className="absolute inset-0 bg-zinc-950/40 backdrop-blur-xl dark:bg-zinc-950/60"
                        onClick={handleDeleteCancel}
                    />

                    <div className="relative w-full max-w-md transform overflow-hidden rounded-[2.5rem] border border-zinc-200 bg-white/90 p-8 shadow-2xl backdrop-blur-md transition-all dark:border-zinc-800 dark:bg-zinc-900/90 animate-in fade-in zoom-in-95 duration-200">
                        <div className="flex flex-col items-center text-center">
                            <div className="mb-5 rounded-2xl bg-rose-50 p-4 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
                                <AlertTriangle className="h-6 w-6 animate-pulse" />
                            </div>

                            <h3 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                                Supprimer l'article ?
                            </h3>
                            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                                Êtes-vous sûr de vouloir supprimer <strong>"{deleteConfirm.postTitle}"</strong> ? Cette action est irréversible.
                            </p>
                        </div>

                        <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:gap-3">
                            <button
                                type="button"
                                onClick={handleDeleteCancel}
                                disabled={deleting}
                                className="flex-1 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 disabled:opacity-50"
                            >
                                Annuler
                            </button>
                            <button
                                type="button"
                                onClick={handleDeleteConfirm}
                                disabled={deleting}
                                className="flex-1 rounded-2xl bg-rose-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-rose-500 shadow-sm shadow-rose-600/10 disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {deleting ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Suppression...
                                    </>
                                ) : (
                                    "Supprimer"
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}
