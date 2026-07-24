"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { CheckCircle2, XCircle, Info, AlertTriangle, X } from "lucide-react";

type ToastType = "success" | "error" | "info" | "warning";

interface Toast {
    id: string;
    type: ToastType;
    title: string;
    message?: string;
    duration?: number;
}

interface ToastContextValue {
    showToast: (type: ToastType, title: string, message?: string, duration?: number) => void;
    success: (title: string, message?: string) => void;
    error: (title: string, message?: string) => void;
    info: (title: string, message?: string) => void;
    warning: (title: string, message?: string) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const removeToast = useCallback((id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    const showToast = useCallback((type: ToastType, title: string, message?: string, duration = 4000) => {
        const id = Math.random().toString(36).substring(2, 9);
        const toast: Toast = { id, type, title, message, duration };

        setToasts((prev) => [...prev, toast]);

        if (duration > 0) {
            setTimeout(() => removeToast(id), duration);
        }
    }, [removeToast]);

    const success = useCallback((title: string, message?: string) => {
        showToast("success", title, message);
    }, [showToast]);

    const error = useCallback((title: string, message?: string) => {
        showToast("error", title, message, 5000);
    }, [showToast]);

    const info = useCallback((title: string, message?: string) => {
        showToast("info", title, message);
    }, [showToast]);

    const warning = useCallback((title: string, message?: string) => {
        showToast("warning", title, message);
    }, [showToast]);

    const getIcon = (type: ToastType) => {
        switch (type) {
            case "success":
                return <CheckCircle2 className="h-5 w-5 shrink-0" />;
            case "error":
                return <XCircle className="h-5 w-5 shrink-0" />;
            case "warning":
                return <AlertTriangle className="h-5 w-5 shrink-0" />;
            case "info":
                return <Info className="h-5 w-5 shrink-0" />;
        }
    };

    const getStyles = (type: ToastType) => {
        switch (type) {
            case "success":
                return "bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-500/10 dark:border-emerald-900/60 dark:text-emerald-200";
            case "error":
                return "bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-500/10 dark:border-rose-900/60 dark:text-rose-200";
            case "warning":
                return "bg-amber-50 border-amber-200 text-amber-800 dark:bg-amber-500/10 dark:border-amber-900/60 dark:text-amber-200";
            case "info":
                return "bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-500/10 dark:border-blue-900/60 dark:text-blue-200";
        }
    };

    return (
        <ToastContext.Provider value={{ showToast, success, error, info, warning }}>
            {children}

            {/* Toast Container */}
            <div className="pointer-events-none fixed inset-0 z-[200] flex flex-col items-end justify-end gap-3 p-4 sm:p-6">
                {toasts.map((toast) => (
                    <div
                        key={toast.id}
                        className={`pointer-events-auto w-full max-w-sm overflow-hidden rounded-2xl border shadow-lg backdrop-blur-md animate-in slide-in-from-right duration-300 ${getStyles(toast.type)}`}
                    >
                        <div className="flex items-start gap-3 p-4">
                            <div className="mt-0.5">{getIcon(toast.type)}</div>
                            <div className="flex-1 space-y-1">
                                <p className="font-semibold">{toast.title}</p>
                                {toast.message && (
                                    <p className="text-sm opacity-90">{toast.message}</p>
                                )}
                            </div>
                            <button
                                onClick={() => removeToast(toast.id)}
                                className="rounded-lg p-1 transition hover:bg-black/10 dark:hover:bg-white/10"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error("useToast must be used within ToastProvider");
    }
    return context;
}
