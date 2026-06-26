"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/src/contexts/auth-context";
import { isFirebaseConfigured } from "@/src/lib/firebase/config";
import { Loader2, Mail, Lock, UserRound, Sparkles, AlertCircle } from "lucide-react";

const schema = z.object({
    name: z.string().min(2, "Le nom est requis"),
    email: z.string().email("Email invalide"),
    password: z.string().min(6, "Au moins 6 caractères"),
});

type FormValues = z.infer<typeof schema>;

export function AuthForm() {
    const searchParams = useSearchParams();
    const { signIn, signUp, signInWithGoogle, resetPassword } = useAuth();
    const [mode, setMode] = useState<"login" | "signup">("login");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const requestedMode = searchParams.get("mode");
        if (requestedMode === "signup") {
            setMode("signup");
        } else {
            setMode("login");
        }
    }, [searchParams]);

    const { register, handleSubmit, getValues, formState: { errors } } = useForm<FormValues>({
        resolver: zodResolver(schema),
    });

    const onSubmit = async (values: FormValues) => {
        setLoading(true);
        setMessage("");
        try {
            if (!isFirebaseConfigured) {
                throw new Error("Firebase n’est pas encore configuré. Suivez la procédure ci-dessous pour activer l’inscription et la connexion.");
            }
            if (mode === "login") {
                await signIn(values.email, values.password);
                setMessage("Connexion réussie.");
            } else {
                await signUp(values.email, values.password, values.name);
                setMessage("Compte créé avec succès.");
            }
        } catch (error) {
            setMessage(error instanceof Error ? error.message : "Une erreur est survenue.");
        } finally {
            setLoading(false);
        }
    };

    const handleGoogle = async () => {
        setLoading(true);
        setMessage("");
        try {
            if (!isFirebaseConfigured) {
                throw new Error("Firebase n’est pas encore configuré. Activez Google Auth dans votre projet Firebase.");
            }
            await signInWithGoogle();
            setMessage("Connexion Google réussie.");
        } catch (error) {
            setMessage(error instanceof Error ? error.message : "La connexion Google a échoué.");
        } finally {
            setLoading(false);
        }
    };

    const handleReset = async () => {
        setLoading(true);
        setMessage("");
        try {
            const email = getValues("email");
            if (!email) {
                throw new Error("Saisissez votre email avant de demander la réinitialisation.");
            }
            if (!isFirebaseConfigured) {
                throw new Error("Firebase n’est pas encore configuré. Configurez l’email de réinitialisation dans votre projet Firebase.");
            }
            await resetPassword(email);
            setMessage("Email de réinitialisation envoyé.");
        } catch (error) {
            setMessage(error instanceof Error ? error.message : "Impossible d’envoyer l’email.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mx-auto flex max-w-2xl flex-col gap-6 rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-indigo-600 p-3 text-white">
                    <Sparkles className="h-5 w-5" />
                </div>
                <div>
                    <h2 className="text-2xl font-semibold text-zinc-950 dark:text-white">{mode === "login" ? "Connexion à MindLog" : "Créer un compte"}</h2>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">Accédez à votre espace auteur et publiez vos idées.</p>
                </div>
            </div>

            {!isFirebaseConfigured ? (
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-900/60 dark:bg-amber-500/10 dark:text-amber-200">
                    <div className="flex items-start gap-2">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <div className="space-y-2">
                            <p className="font-medium">Firebase n’est pas encore configuré.</p>
                            <ol className="list-decimal space-y-1 pl-5">
                                <li>Créez un projet Firebase.</li>
                                <li>Activez l’authentification email et Google.</li>
                                <li>Ajoutez les variables dans le fichier .env.local.</li>
                            </ol>
                        </div>
                    </div>
                </div>
            ) : null}

            <div className="flex gap-2 rounded-full bg-zinc-100 p-1 dark:bg-zinc-800">
                <button type="button" onClick={() => setMode("login")} className={`flex-1 rounded-full px-4 py-2 text-sm font-medium ${mode === "login" ? "bg-white text-zinc-950 shadow-sm dark:bg-zinc-900 dark:text-white" : "text-zinc-500"}`}>
                    Se connecter
                </button>
                <button type="button" onClick={() => setMode("signup")} className={`flex-1 rounded-full px-4 py-2 text-sm font-medium ${mode === "signup" ? "bg-white text-zinc-950 shadow-sm dark:bg-zinc-900 dark:text-white" : "text-zinc-500"}`}>
                    S’inscrire
                </button>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
                {mode === "signup" && (
                    <label className="block space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                        <span className="flex items-center gap-2"><UserRound className="h-4 w-4" />Nom complet</span>
                        <input {...register("name")} className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 outline-none dark:border-zinc-700 dark:bg-zinc-950" placeholder="Votre nom" />
                        {errors.name && <span className="text-xs text-red-500">{errors.name.message}</span>}
                    </label>
                )}

                <label className="block space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                    <span className="flex items-center gap-2"><Mail className="h-4 w-4" />Email</span>
                    <input type="email" {...register("email")} className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 outline-none dark:border-zinc-700 dark:bg-zinc-950" placeholder="vous@example.com" />
                    {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
                </label>

                <label className="block space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                    <span className="flex items-center gap-2"><Lock className="h-4 w-4" />Mot de passe</span>
                    <input type="password" {...register("password")} className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 outline-none dark:border-zinc-700 dark:bg-zinc-950" placeholder="••••••••" />
                    {errors.password && <span className="text-xs text-red-500">{errors.password.message}</span>}
                </label>

                <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-indigo-600 px-4 py-3 font-medium text-white transition hover:bg-indigo-700" disabled={loading}>
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                    {mode === "login" ? "Se connecter" : "Créer mon compte"}
                </button>
            </form>

            <button type="button" onClick={handleGoogle} className="rounded-full border border-zinc-200 px-4 py-3 text-sm font-medium text-zinc-700 transition hover:border-zinc-300 dark:border-zinc-700 dark:text-zinc-300">
                Continuer avec Google
            </button>
            <button type="button" onClick={handleReset} className="text-sm font-medium text-indigo-600">Mot de passe oublié ?</button>

            {message ? <p className="text-sm text-zinc-600 dark:text-zinc-400">{message}</p> : null}
        </div>
    );
}
