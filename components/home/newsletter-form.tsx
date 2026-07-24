"use client";

export function NewsletterForm() {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const email = (e.currentTarget.elements[0] as HTMLInputElement).value;
        window.location.href = `/auth?mode=signup&email=${encodeURIComponent(email)}`;
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row"
        >
            <input
                type="email"
                name="email"
                placeholder="Votre email"
                required
                className="rounded-full border border-zinc-300 bg-white px-4 py-3 text-sm outline-none dark:border-zinc-700 dark:bg-zinc-900"
            />
            <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-indigo-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-indigo-700"
            >
                S'inscrire
            </button>
        </form>
    );
}
