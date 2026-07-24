"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/src/contexts/auth-context";
import { useToast } from "@/src/contexts/toast-context";
import { addComment, getCommentsByPost, deleteComment } from "@/src/lib/firebase/firestore";
import { formatDate } from "@/src/lib/utils";
import { MessageCircle, Send, Trash2, Loader2, UserCircle2 } from "lucide-react";
import Image from "next/image";

interface Comment {
    id: string;
    userId: string;
    userName: string;
    userAvatar: string;
    content: string;
    createdAt: string;
}

interface CommentsSectionProps {
    postId: string;
}

export function CommentsSection({ postId }: CommentsSectionProps) {
    const { user } = useAuth();
    const toast = useToast();
    const [comments, setComments] = useState<Comment[]>([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [newComment, setNewComment] = useState("");
    const [deletingId, setDeletingId] = useState<string | null>(null);

    useEffect(() => {
        loadComments();
    }, [postId]);

    const loadComments = async () => {
        try {
            const data = await getCommentsByPost(postId);
            setComments(data as Comment[]);
        } catch (error) {
            console.error("Erreur de chargement des commentaires:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!user) {
            toast.warning("Connexion requise", "Vous devez être connecté pour commenter");
            return;
        }

        if (!newComment.trim()) {
            toast.warning("Commentaire vide", "Écrivez quelque chose avant de publier");
            return;
        }

        setSubmitting(true);

        try {
            const comment = await addComment(
                postId,
                user.uid,
                user.displayName || "Utilisateur",
                user.photoURL || "",
                newComment.trim()
            );

            setComments((prev) => [...prev, comment as Comment]);
            setNewComment("");
            toast.success("Commentaire publié !", "Votre commentaire a été ajouté");
        } catch (error) {
            console.error("Erreur de publication:", error);
            toast.error("Échec de publication", "Impossible de publier votre commentaire");
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (commentId: string) => {
        if (!user) return;

        setDeletingId(commentId);

        try {
            await deleteComment(commentId, postId);
            setComments((prev) => prev.filter((c) => c.id !== commentId));
            toast.success("Commentaire supprimé", "Le commentaire a été supprimé");
        } catch (error) {
            console.error("Erreur de suppression:", error);
            toast.error("Échec de suppression", "Impossible de supprimer le commentaire");
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <section id="comments" className="rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-6 flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-indigo-600" />
                <h2 className="text-2xl font-semibold text-zinc-950 dark:text-white">
                    Commentaires ({comments.length})
                </h2>
            </div>

            {/* Formulaire de commentaire */}
            {user ? (
                <form onSubmit={handleSubmit} className="mb-8 space-y-4">
                    <div className="flex items-start gap-3">
                        {user.photoURL ? (
                            <Image
                                src={user.photoURL}
                                alt={user.displayName || "Avatar"}
                                width={40}
                                height={40}
                                className="rounded-full object-cover"
                            />
                        ) : (
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
                                <UserCircle2 className="h-6 w-6 text-zinc-400" />
                            </div>
                        )}
                        <div className="flex-1">
                            <textarea
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                placeholder="Ajoutez un commentaire..."
                                rows={3}
                                className="w-full resize-none rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:focus:border-indigo-500 dark:focus:bg-zinc-900"
                            />
                            <div className="mt-2 flex justify-end">
                                <button
                                    type="submit"
                                    disabled={submitting || !newComment.trim()}
                                    className="flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {submitting ? (
                                        <>
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                            Publication...
                                        </>
                                    ) : (
                                        <>
                                            <Send className="h-4 w-4" />
                                            Publier
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            ) : (
                <div className="mb-8 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-center dark:border-zinc-800 dark:bg-zinc-950">
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        Vous devez être{" "}
                        <a href="/auth" className="font-medium text-indigo-600 hover:underline">
                            connecté
                        </a>{" "}
                        pour commenter
                    </p>
                </div>
            )}

            {/* Liste des commentaires */}
            {loading ? (
                <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-indigo-600" />
                </div>
            ) : comments.length > 0 ? (
                <div className="space-y-4">
                    {comments.map((comment) => (
                        <div
                            key={comment.id}
                            className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div className="flex items-start gap-3">
                                    {comment.userAvatar ? (
                                        <Image
                                            src={comment.userAvatar}
                                            alt={comment.userName}
                                            width={36}
                                            height={36}
                                            className="rounded-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-200 dark:bg-zinc-800">
                                            <UserCircle2 className="h-5 w-5 text-zinc-400" />
                                        </div>
                                    )}
                                    <div className="flex-1">
                                        <div className="mb-1 flex items-center gap-2 text-sm">
                                            <span className="font-semibold text-zinc-950 dark:text-white">
                                                {comment.userName}
                                            </span>
                                            <span className="text-zinc-500 dark:text-zinc-400">·</span>
                                            <span className="text-zinc-500 dark:text-zinc-400">
                                                {formatDate(comment.createdAt)}
                                            </span>
                                        </div>
                                        <p className="leading-7 text-zinc-700 dark:text-zinc-300">
                                            {comment.content}
                                        </p>
                                    </div>
                                </div>

                                {user && user.uid === comment.userId && (
                                    <button
                                        onClick={() => handleDelete(comment.id)}
                                        disabled={deletingId === comment.id}
                                        className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10 dark:hover:text-rose-400 disabled:opacity-50"
                                    >
                                        {deletingId === comment.id ? (
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                        ) : (
                                            <Trash2 className="h-4 w-4" />
                                        )}
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="py-12 text-center">
                    <MessageCircle className="mx-auto mb-3 h-12 w-12 text-zinc-300 dark:text-zinc-700" />
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                        Aucun commentaire pour le moment. Soyez le premier à commenter !
                    </p>
                </div>
            )}
        </section>
    );
}
