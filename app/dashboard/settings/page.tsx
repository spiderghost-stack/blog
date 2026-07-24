"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/contexts/auth-context";
import { useToast } from "@/src/contexts/toast-context";
import { getUserProfile, updateUserProfile } from "@/src/lib/firebase/firestore";
import { User, Mail, Lock, ArrowLeft, Loader2, Save } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function SettingsPage() {
    const router = useRouter();
    const { user } = useAuth();
    const toast = useToast();
    const [displayName, setDisplayName] = useState("");
    const [email, setEmail] = useState("");
    const [bio, setBio] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
    const [hasChanges, setHasChanges] = useState(false);

    useEffect(() => {
        if (!user) {
            router.push("/auth");
            return;
        }

        const loadProfile = async () => {
            setDisplayName(user.displayName || "");
            setEmail(user.email || "");

            // Charger la bio depuis Firestore
            const profile = await getUserProfile(user.uid);
            if (profile && profile.bio) {
                setBio(profile.bio);
            }

            setIsLoading(false);
        };

        loadProfile();
    }, [user, router]);

    useEffect(() => {
        if (!user) return;
        const changed = displayName !== (user.displayName || "") || bio !== "";
        setHasChanges(changed);
    }, [displayName, bio, user]);

    const handleSave = async () => {
        if (!user) return;

        setIsSaving(true);
        setMessage(null);

        try {
            // Mettre à jour le nom d'affichage Firebase Auth
            if (displayName !== user.displayName) {
                const { updateProfile } = await import("firebase/auth");
                await updateProfile(user, {
                    displayName: displayName.trim() || user.displayName,
                });
            }

            // Mettre à jour la bio dans Firestore
            await updateUserProfile(user.uid, {
                bio: bio.trim(),
                displayName: displayName.trim(),
            });

            setMessage({ type: "success", text: "Profil mis à jour avec succès !" });
            toast.success("Profil mis à jour", "Vos modifications ont été enregistrées");
            setHasChanges(false);
        } catch (error: any) {
            console.error("Erreur de mise à jour:", error);
            const errorMsg = error.message || "Une erreur est survenue";
            setMessage({ type: "error", text: errorMsg });
            toast.error("Échec de la mise à jour", errorMsg);
        } finally {
            setIsSaving(false);
        }
    };

    if (!user || isLoading) {
        return (
            <main className="mx-auto flex min-h-screen w-full max-w-2xl items-center justify-center px-4">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
            </main>
        );
    }

    return (
        <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12">
            <div className="flex items-center justify-between">
                <Link href="/dashboard" className="flex items-center gap-2 text-sm font-medium text-zinc-600 transition hover:text-indigo-600 dark:text-zinc-400">
                    <ArrowLeft className="h-4 w-4" />
                    Retour au dashboard
                </Link>
                <h1 className="text-2xl font-bold text-zinc-950 dark:text-white">Paramètres</h1>
                <div className="w-24" />
            </div>

            {message && (
                <div
                    className={`rounded-2xl border p-4 text-sm ${
                        message.type === "success"
                            ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-500/10 dark:text-emerald-200"
                            : "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-500/10 dark:text-rose-200"
                    }`}
                >
                    {message.text}
                </div>
            )}

            <div className="rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <h2 className="mb-6 text-xl font-semibold text-zinc-950 dark:text-white">Informations du profil</h2>

                <div className="space-y-6">
                    {/* Avatar */}
                    <div className="flex items-center gap-4">
                        {user.photoURL ? (
                            <Image
                                src={user.photoURL}
                                alt="Avatar"
                                width={80}
                                height={80}
                                className="rounded-full border-2 border-zinc-200 object-cover dark:border-zinc-700"
                            />
                        ) : (
                            <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-zinc-200 bg-zinc-100 text-zinc-400 dark:border-zinc-700 dark:bg-zinc-800">
                                <User className="h-8 w-8" />
                            </div>
                        )}
                        <div>
                            <p className="font-semibold text-zinc-950 dark:text-white">{user.displayName || "Utilisateur"}</p>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                {user.providerData[0]?.providerId === "google.com" ? "Connecté via Google" : "Connecté par email"}
                            </p>
                        </div>
                    </div>

                    {/* Nom d'affichage */}
                    <label className="block space-y-2">
                        <span className="flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                            <User className="h-4 w-4" />
                            Nom d'affichage
                        </span>
                        <input
                            type="text"
                            value={displayName}
                            onChange={(e) => setDisplayName(e.target.value)}
                            placeholder="Votre nom"
                            className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:bg-white dark:border-zinc-700 dark:bg-zinc-950 dark:focus:border-indigo-500 dark:focus:bg-zinc-900"
                        />
                    </label>

                    {/* Email (lecture seule) */}
                    <label className="block space-y-2">
                        <span className="flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                            <Mail className="h-4 w-4" />
                            Email
                        </span>
                        <input
                            type="email"
                            value={email}
                            readOnly
                            className="w-full rounded-2xl border border-zinc-200 bg-zinc-100 px-4 py-3 text-zinc-500 outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 cursor-not-allowed"
                        />
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                            L'email ne peut pas être modifié pour des raisons de sécurité
                        </p>
                    </label>

                    {/* Bio */}
                    <label className="block space-y-2">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Bio</span>
                            <span className="text-xs text-zinc-500 dark:text-zinc-400">
                                {bio.length}/500 caractères
                            </span>
                        </div>
                        <textarea
                            value={bio}
                            onChange={(e) => {
                                if (e.target.value.length <= 500) {
                                    setBio(e.target.value);
                                }
                            }}
                            placeholder="Parlez-nous de vous... Qui êtes-vous ? Qu'aimez-vous ? Quels sont vos centres d'intérêt ?"
                            rows={5}
                            maxLength={500}
                            className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 outline-none resize-none transition focus:border-indigo-500 focus:bg-white dark:border-zinc-700 dark:bg-zinc-950 dark:focus:border-indigo-500 dark:focus:bg-zinc-900"
                        />
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                            Votre bio sera affichée sur votre profil public et sous vos articles
                        </p>
                    </label>

                    {/* Bouton de sauvegarde */}
                    <button
                        type="button"
                        onClick={handleSave}
                        disabled={isSaving || !hasChanges}
                        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {isSaving ? (
                            <>
                                <Loader2 className="h-5 w-5 animate-spin" />
                                Sauvegarde...
                            </>
                        ) : (
                            <>
                                <Save className="h-5 w-5" />
                                Sauvegarder les modifications
                            </>
                        )}
                    </button>
                </div>
            </div>

            <div className="rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <h2 className="mb-6 text-xl font-semibold text-zinc-950 dark:text-white">Sécurité</h2>

                <div className="space-y-4">
                    <div className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-indigo-50 p-2 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
                                <Lock className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="font-semibold text-zinc-950 dark:text-white">Mot de passe</p>
                                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                    {user.providerData[0]?.providerId === "google.com"
                                        ? "Géré par Google"
                                        : "Dernière modification : inconnue"}
                                </p>
                            </div>
                        </div>
                        {user.providerData[0]?.providerId !== "google.com" && (
                            <button
                                type="button"
                                disabled
                                className="rounded-full border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Modifier
                            </button>
                        )}
                    </div>

                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        La modification du mot de passe sera disponible prochainement
                    </p>
                </div>
            </div>

            <div className="rounded-[2rem] border border-rose-200 bg-rose-50 p-6 dark:border-rose-900 dark:bg-rose-500/10">
                <h2 className="mb-4 text-xl font-semibold text-rose-800 dark:text-rose-300">Zone de danger</h2>
                <p className="mb-4 text-sm text-rose-700 dark:text-rose-400">
                    La suppression de compte sera disponible prochainement. Pour le moment, contactez le support si vous souhaitez supprimer votre compte.
                </p>
                <button
                    type="button"
                    disabled
                    className="rounded-2xl border border-rose-300 bg-rose-100 px-6 py-3 font-medium text-rose-800 transition hover:bg-rose-200 dark:border-rose-800 dark:bg-rose-900/50 dark:text-rose-300 dark:hover:bg-rose-900 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    Supprimer mon compte (bientôt disponible)
                </button>
            </div>
        </main>
    );
}
