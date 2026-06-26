"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UploadCloud } from "lucide-react";
import { BlogEditor } from "@/components/blog/editor";
import { categories } from "@/src/constants";
import { useAuth } from "@/src/contexts/auth-context";
import { slugify } from "@/src/lib/utils";

export default function NewPostPage() {
    const router = useRouter();
    const { user, loading } = useAuth();
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState<string>(categories[0]);
    const [content, setContent] = useState("");
    const [coverImage, setCoverImage] = useState<string | null>(null);
    const [publishMessage, setPublishMessage] = useState("");

    const handlePublish = () => {
        if (loading) {
            return;
        }

        if (!user) {
            setPublishMessage("Créez un compte ou connectez-vous pour publier un article.");
            router.push("/auth?mode=signup");
            return;
        }

        setPublishMessage(`Votre article est prêt à être publié${coverImage ? " avec une image de couverture" : ""}.`);
    };

    const handleCoverUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) {
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            setCoverImage(typeof reader.result === "string" ? reader.result : null);
        };
        reader.readAsDataURL(file);
    };
    return (
        <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-8 px-5 py-12 sm:px-6 lg:px-8">
            <div className="space-y-3">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-600">Nouvel article</p>
                <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 dark:text-white">Créer un nouvel article</h1>
            </div>

            <div className="rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
                    <div className="space-y-6">
                        <label className="block space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                            <span>Titre</span>
                            <input value={title} onChange={(event) => setTitle(event.target.value)} className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 outline-none dark:border-zinc-700 dark:bg-zinc-950" placeholder="Titre de l’article" />
                        </label>
                        <label className="block space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                            <span>Slug</span>
                            <input value={slugify(title)} className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 outline-none dark:border-zinc-700 dark:bg-zinc-950" readOnly />
                        </label>
                        <BlogEditor content={content} onChange={setContent} />
                    </div>

                    <div className="space-y-6">
                        <label className="block space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                            <span>Catégorie</span>
                            <select value={category} onChange={(event) => setCategory(event.target.value)} className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 outline-none dark:border-zinc-700 dark:bg-zinc-950">
                                {categories.map((item) => (
                                    <option key={item} value={item}>{item}</option>
                                ))}
                            </select>
                        </label>
                        <div className="space-y-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
                            <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-zinc-300 p-4 text-center text-sm text-zinc-600 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-zinc-700 dark:text-zinc-400">
                                <UploadCloud className="h-5 w-5" />
                                <span>{coverImage ? "Changer l’image de couverture" : "Importer une image de couverture"}</span>
                                <input type="file" accept="image/*" onChange={handleCoverUpload} className="sr-only" />
                            </label>
                            {coverImage ? (
                                <img src={coverImage} alt="Aperçu de la couverture" className="h-36 w-full rounded-2xl object-cover" />
                            ) : null}
                            <p className="text-sm font-semibold text-zinc-950 dark:text-white">Aperçu rapide</p>
                            <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400">{title || "Votre titre apparaîtra ici…"}</p>
                        </div>
                        {!loading && !user ? (
                            <div className="space-y-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-900/60 dark:bg-amber-500/10 dark:text-amber-200">
                                <p className="font-medium">L’inscription est nécessaire pour publier un article.</p>
                                <p>Créez un compte ou connectez-vous pour débloquer la publication.</p>
                                <button type="button" onClick={() => router.push("/auth?mode=signup")} className="rounded-full bg-indigo-600 px-4 py-2 font-medium text-white transition hover:bg-indigo-700">
                                    S’inscrire pour publier
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                <button type="button" onClick={handlePublish} className="w-full rounded-full bg-indigo-600 px-4 py-3 font-medium text-white transition hover:bg-indigo-700">
                                    Publier l’article
                                </button>
                                {publishMessage ? <p className="text-sm text-zinc-600 dark:text-zinc-400">{publishMessage}</p> : null}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
