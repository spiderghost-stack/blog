import { Search as SearchIcon } from "lucide-react";
import { PostCard } from "@/components/blog/post-card";
import { mockPosts } from "@/src/lib/data/mock";

export default function SearchPage() {
    return (
        <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-10 px-5 py-12 sm:px-6 lg:px-8">
            <section className="space-y-6">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-600">Recherche</p>
                <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
                    Trouvez rapidement ce que vous cherchez
                </h1>
                <label className="flex items-center gap-3 rounded-3xl border border-zinc-200 bg-white px-4 py-4 text-sm text-zinc-500 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                    <SearchIcon className="h-5 w-5" />
                    <input className="w-full bg-transparent outline-none" placeholder="Rechercher par titre, contenu, catégorie ou tag" />
                </label>
            </section>

            <section className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                {mockPosts.map((post) => (
                    <PostCard key={post.id} post={post} />
                ))}
            </section>
        </main>
    );
}
