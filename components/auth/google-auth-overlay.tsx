"use client";

import { useEffect, useState } from "react";
import { Loader2, Shield, CheckCircle2 } from "lucide-react";

interface GoogleAuthOverlayProps {
    isLoading: boolean;
}

export function GoogleAuthOverlay({ isLoading }: GoogleAuthOverlayProps) {
    const [step, setStep] = useState(0);

    useEffect(() => {
        if (!isLoading) {
            setStep(0);
            return;
        }

        const steps = [
            { delay: 0, value: 0 },
            { delay: 800, value: 1 },
            { delay: 1600, value: 2 },
        ];

        const timeouts: NodeJS.Timeout[] = [];

        steps.forEach(({ delay, value }) => {
            const timeout = setTimeout(() => setStep(value), delay);
            timeouts.push(timeout);
        });

        return () => {
            timeouts.forEach(clearTimeout);
            setStep(0);
        };
    }, [isLoading]);

    if (!isLoading) return null;

    const steps = [
        {
            icon: <Shield className="h-8 w-8" />,
            title: "Connexion sécurisée",
            description: "Ouverture du popup Google...",
        },
        {
            icon: <Loader2 className="h-8 w-8 animate-spin" />,
            title: "En attente",
            description: "Sélectionnez votre compte Google",
        },
        {
            icon: <CheckCircle2 className="h-8 w-8" />,
            title: "Authentification",
            description: "Connexion en cours...",
        },
    ];

    const currentStep = steps[step];

    return (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 animate-in fade-in duration-300">
            {/* Backdrop ultra-premium avec effet de flou */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/40 via-zinc-950/60 to-zinc-950/40 backdrop-blur-2xl" />

            {/* Particules animées en arrière-plan */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-1/2 -left-1/2 h-full w-full animate-spin-slow">
                    <div className="h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />
                </div>
                <div className="absolute -bottom-1/2 -right-1/2 h-full w-full animate-spin-slow-reverse">
                    <div className="h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
                </div>
            </div>

            {/* Card principale */}
            <div className="relative w-full max-w-md transform overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/90 p-10 shadow-2xl backdrop-blur-xl transition-all dark:border-zinc-800 dark:bg-zinc-900/90 animate-in zoom-in-95 duration-300">
                {/* Logo Google stylisé */}
                <div className="mb-8 flex justify-center">
                    <div className="relative">
                        <div className="absolute inset-0 animate-pulse rounded-2xl bg-gradient-to-br from-blue-500/20 via-red-500/20 to-yellow-500/20 blur-xl" />
                        <div className="relative rounded-2xl bg-white p-4 shadow-lg dark:bg-zinc-800">
                            <svg className="h-12 w-12" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Contenu dynamique avec transitions */}
                <div className="space-y-6 text-center">
                    {/* Icône avec animation */}
                    <div className="flex justify-center">
                        <div className="rounded-2xl bg-indigo-50 p-4 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400 animate-in zoom-in duration-300">
                            {currentStep.icon}
                        </div>
                    </div>

                    {/* Titre et description avec fade-in */}
                    <div className="space-y-2 animate-in fade-in slide-in-from-bottom-4 duration-300">
                        <h3 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                            {currentStep.title}
                        </h3>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                            {currentStep.description}
                        </p>
                    </div>

                    {/* Barre de progression stylisée */}
                    <div className="space-y-2">
                        <div className="flex justify-center gap-2">
                            {steps.map((_, index) => (
                                <div
                                    key={index}
                                    className={`h-1.5 w-12 rounded-full transition-all duration-500 ${
                                        index <= step
                                            ? "bg-indigo-600 dark:bg-indigo-500"
                                            : "bg-zinc-200 dark:bg-zinc-800"
                                    }`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Message d'aide contextuel */}
                    <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4 text-left dark:border-blue-900/60 dark:bg-blue-500/10">
                        <div className="flex gap-3">
                            <div className="mt-0.5 shrink-0">
                                <div className="rounded-lg bg-blue-100 p-1.5 dark:bg-blue-900/50">
                                    <svg className="h-4 w-4 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm font-medium text-blue-900 dark:text-blue-200">
                                    Popup bloqué ?
                                </p>
                                <p className="text-xs text-blue-700 dark:text-blue-300">
                                    Si le popup ne s'ouvre pas, vérifiez que votre navigateur n'a pas bloqué les fenêtres contextuelles.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Indicateur de sécurité */}
                    <div className="flex items-center justify-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                        <Shield className="h-3.5 w-3.5 text-green-600 dark:text-green-500" />
                        <span>Connexion sécurisée par Google</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
