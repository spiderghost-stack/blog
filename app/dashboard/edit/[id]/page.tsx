"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/contexts/auth-context";
import { useToast } from "@/src/contexts/toast-context";
import { getPostById, updatePost } from "@/src/lib/firebase/firestore";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { Link as LinkIcon, Loader2, UserCircle2, Upload, X, ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/src/types";

interface EditPostPageProps {
    params: Promise<{ id: string }>;
}

export default function EditPostPage({ params }: EditPostPageProps) {
    const router = useRouter();
    const { user } = useAuth();
    const toast = useToast();
    const [postId, setPostId] = useState<string>("");
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("Design");
    const [coverImage, setCoverImage] = useState("");
    const [uploadMode, setUploadMode] = useState<"url" | "file">("url");
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const editor = useEditor({
        extensions: [
            StarterKit,
            Placeholder.configure({
                placeholder: "Modifiez votre contenu...",
            }),
        ],
        content: "",
        editorProps: {
            attributes: {
                class: "prose prose-sm sm:prose-base dark:prose-invert focus:outline-none min-h-[150px] max-w-none resize-none",
            },
        },
    });

    useEffect(() => {
        params.then(({ id }) => {
            setPostId(id);
            loadPost(id);
        });
    }, []);

    const loadPost = async (id: string) => {
        try {
            const post = await getPostById(id);
            if (!post) {
                setError("Article introuvable");
                return;
            }

            if (user && post.authorId !== user.uid) {
                setError("Vous n'êtes pas autorisé à modifier cet article");
                return;
            }

            setTitle(post.title);
            setCategory(post.category);
            setCoverImage(post.coverImage || "");
            setUploadMode(post.coverImage?.startsWith("data:") ? "file" : "url");
            if (editor) {
                editor.commands.setContent(post.local || post.content || "");
            }
        } catch (err) {
            console.error("Erreur de chargement:", err);
            setError("Impossible de charger l'article");
        } finally {
            setIsLoading(false);
        }
    };

    const compressImage = (file: File, maxWidth: number = 1200, quality: number = 0.8): Promise<Blob> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = document.createElement('img');
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    let width = img.width;
                    let height = img.height;

                    if (width > maxWidth) {
                        height = (height * maxWidth) / width;
                        width = maxWidth;
                    }

                    canvas.width = width;
                    canvas.height = height;
                    const ctx = canvas.getContext('2d');
                    if (!ctx) {
                        reject(new Error("Impossible de créer le contexte canvas"));
                        return;
                    }
                    ctx.drawImage(img, 0, 0, width, height);

                    canvas.toBlob((blob) => {
                        if (blob) {
                            resolve(blob);
                        } else {
                            reject(new Error("Échec de la compression"));
                        }
                    }, file.type, quality);
                };
                img.onerror = () => reject(new Error("Impossible de charger l'image"));
                img.src = e.target?.result as string;
            };
            reader.onerror = () => reject(new Error("Erreur de lecture du fichier"));
            reader.readAsDataURL(file);
        });
    };

    const blobToBase64 = (blob: Blob): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = (error) => reject(error);
            reader.readAsDataURL(blob);
        });
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("Veuillez sélectionner une image valide");
            return;
        }

        const maxRawSize = 10 * 1024 * 1024;
        if (file.size > maxRawSize) {
            setError("L'image est trop volumineuse (max 10MB)");
            return;
        }

        try {
            setError("Compression de l'image en cours...");
            const compressedBlob = await compressImage(file, 1200, 0.8);
            const maxCompressedSize = 500 * 1024;

            if (compressedBlob.size > maxCompressedSize) {
                const recompressedBlob = await compressImage(file, 800, 0.6);
                if (recompressedBlob.size > maxCompressedSize) {
                    setError(`Image trop grande (${Math.round(recompressedBlob.size / 1024)}KB). Choisissez une image plus petite.`);
                    return;
                }
                const base64 = await blobToBase64(recompressedBlob);
                setCoverImage(base64);
                setError(null);
            } else {
                const base64 = await blobToBase64(compressedBlob);
                setCoverImage(base64);
                setError(null);
            }
        } catch (err) {
            console.error("Erreur de traitement:", err);
            setError("Impossible de traiter l'image");
        }
    };

    const handleSave = async () => {
        if (!user) {
            setError("Vous devez être connecté");
            return;
        }
        if (!title.trim() || !editor?.getText().trim()) {
            setError("Le titre et le contenu sont obligatoires");
            return;
        }

        setIsSaving(true);
        setError(null);

        try {
            await updatePost(postId, {
                title,
                content: editor.getHTML(),
                summary: editor.getText().slice(0, 150) + "...",
                excerpt: editor.getText().slice(0, 150) + "...",
                coverImage: coverImage.trim(),
                category,
                readTime: Math.ceil((editor.getText().length || 0) / 1000),
                readingTime: Math.ceil((editor.getText().length || 0) / 1000),
                local: editor.getHTML(),
                updatedAt: new Date().toISOString(),
            });

            toast.success("Article mis à jour !", `"${title}" a été modifié avec succès`);
            setTimeout(() => router.push("/dashboard"), 500);
        } catch (err: any) {
            console.error("Erreur de sauvegarde", err);
            const errorMsg = err.message || "Une erreur est survenue";
            setError(errorMsg);
            toast.error("Échec de la mise à jour", errorMsg);
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return (
            <main className="mx-auto flex min-h-screen w-full max-w-2xl items-center justify-center px-4">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
            </main>
        );
    }

    if (error && !title) {
        return (
            <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col items-center justify-center px-4">
                <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-600 dark:border-rose-900 dark:bg-rose-500/10 dark:text-rose-400">
                    {error}
                </div>
                <Link href="/dashboard" className="mt-4 text-indigo-600 hover:underline">
                    Retour au dashboard
                </Link>
            </main>
        );
    }

    return (
        <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col items-center justify-start px-4 py-8 sm:px-6 sm:py-12">
            <div className="w-full rounded-2xl border border-zinc-200 bg-white shadow-md dark:border-zinc-800 dark:bg-zinc-900">
                <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-4 dark:border-zinc-800">
                    <Link href="/dashboard" className="flex items-center gap-2 text-sm text-zinc-600 hover:text-indigo-600 dark:text-zinc-400">
                        <ArrowLeft className="h-4 w-4" />
                        Retour
                    </Link>
                    <h1 className="text-xl font-bold text-zinc-950 dark:text-white">Modifier l'article</h1>
                    <div className="w-16" />
                </div>

                <div className="p-4 sm:p-6 space-y-6">
                    {error && (
                        <div className="rounded-xl bg-rose-50 p-3 text-sm text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
                            {error}
                        </div>
                    )}

                    <div className="flex items-center gap-3">
                        {user?.photoURL ? (
                            <Image src={user.photoURL} alt="Avatar" width={44} height={44} className="rounded-full object-cover" />
                        ) : (
                            <UserCircle2 className="h-11 w-11 text-zinc-400" />
                        )}
                        <div>
                            <p className="font-semibold text-zinc-950 dark:text-white">{user?.displayName || "Auteur"}</p>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="mt-0.5 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-xs font-medium text-zinc-600 outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                            >
                                <option value="Technologie">Technologie</option>
                                <option value="Personnel">Personnel</option>
                                <option value="Développement">Développement</option>
                                <option value="Productivité">Productivité</option>
                                <option value="Design">Design</option>
                                <option value="Science">Science</option>
                                <option value="Intelligence Artificielle">Intelligence Artificielle</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <input
                            type="text"
                            placeholder="Titre de la publication..."
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full border-none bg-transparent px-0 py-2 text-2xl font-bold text-zinc-950 placeholder:text-zinc-400 outline-none dark:text-white dark:placeholder:text-zinc-500"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Contenu</label>
                        <div className="w-full rounded-2xl border-2 border-zinc-200 bg-zinc-50/50 p-4 text-zinc-900 focus-within:border-indigo-500 focus-within:bg-white dark:border-zinc-800 dark:bg-zinc-950/50 dark:text-white dark:focus-within:border-indigo-500 dark:focus-within:bg-zinc-900 transition-all shadow-inner">
                            <EditorContent editor={editor} />
                        </div>
                    </div>

                    <div className="rounded-2xl border border-zinc-200 bg-zinc-50/50 p-4 dark:border-zinc-800 dark:bg-zinc-950/50 space-y-3">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                                {uploadMode === "url" ? <LinkIcon className="h-4 w-4 text-indigo-500" /> : <Upload className="h-4 w-4 text-indigo-500" />}
                                <span>Image de couverture</span>
                            </div>
                            <div className="flex gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-900">
                                <button
                                    type="button"
                                    onClick={() => setUploadMode("url")}
                                    className={`rounded px-2 py-1 text-xs font-medium transition ${uploadMode === "url" ? "bg-white text-indigo-600 shadow-sm dark:bg-zinc-800" : "text-zinc-500"}`}
                                >
                                    URL
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setUploadMode("file")}
                                    className={`rounded px-2 py-1 text-xs font-medium transition ${uploadMode === "file" ? "bg-white text-indigo-600 shadow-sm dark:bg-zinc-800" : "text-zinc-500"}`}
                                >
                                    Fichier
                                </button>
                            </div>
                        </div>

                        {uploadMode === "url" ? (
                            <input
                                type="url"
                                placeholder="Collez le lien de votre image"
                                value={coverImage.startsWith("data:") ? "" : coverImage}
                                onChange={(e) => setCoverImage(e.target.value)}
                                className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-indigo-500 transition-colors"
                            />
                        ) : (
                            <div className="space-y-2">
                                <label className="flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-zinc-300 bg-white px-3 py-6 text-sm text-zinc-600 transition hover:border-indigo-500 hover:text-indigo-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-indigo-500">
                                    <Upload className="h-6 w-6" />
                                    <span className="text-center">{coverImage.startsWith("data:") ? "Changer l'image" : "Choisir une image"}</span>
                                    <span className="text-xs text-zinc-400">JPG, PNG, GIF (max 10MB)</span>
                                    <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                                </label>
                                {coverImage.startsWith("data:") && (
                                    <button
                                        type="button"
                                        onClick={() => { setCoverImage(""); setError(null); }}
                                        className="flex items-center gap-1 text-xs text-rose-600 hover:underline dark:text-rose-400"
                                    >
                                        <X className="h-3 w-3" />
                                        Supprimer l'image
                                    </button>
                                )}
                            </div>
                        )}

                        {coverImage.trim() && (
                            <div className="relative mt-2 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
                                <div className="bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">Aperçu :</div>
                                <img src={coverImage} alt="Aperçu" className="max-h-[200px] w-full object-cover" onError={(e) => { (e.target as HTMLElement).style.display = "none"; }} />
                            </div>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={handleSave}
                        disabled={isSaving}
                        className="w-full rounded-xl bg-indigo-600 py-3.5 text-base font-bold text-white transition hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                    >
                        {isSaving ? (
                            <span className="flex items-center justify-center gap-2">
                                <Loader2 className="h-5 w-5 animate-spin" />
                                Sauvegarde en cours...
                            </span>
                        ) : (
                            "Sauvegarder les modifications"
                        )}
                    </button>
                </div>
            </div>
        </main>
    );
}
