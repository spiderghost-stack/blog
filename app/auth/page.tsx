import { Suspense } from "react";
import { AuthForm } from "@/components/auth/auth-form";

export default function AuthPage() {
    return (
        <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-5 py-16 sm:px-6 lg:px-8">
            <Suspense fallback={null}>
                <AuthForm />
            </Suspense>
        </main>
    );
}
