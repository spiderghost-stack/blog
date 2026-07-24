"use client";

import { useState, useEffect } from "react";
import { Eye, Heart, MessageCircle } from "lucide-react";
import { incrementViews, toggleLike, checkIfLiked } from "@/src/lib/firebase/firestore";
import { useAuth } from "@/src/contexts/auth-context";
import { ShareMenu } from "@/components/ui/share-menu";

interface ArticleActionsProps {
    postId: string;
    initialViews: number;
    initialLikes: number;
    commentCount: number;
    title: string;
    excerpt: string;
}

export function ArticleActions({ postId, initialViews, initialLikes, commentCount, title, excerpt }: ArticleActionsProps) {
    const { user } = useAuth();
    const [views, setViews] = useState(initialViews);
    const [likes, setLikes] = useState(initialLikes);
    const [liked, setLiked] = useState(false);
    const [viewIncremented, setViewIncremented] = useState(false);

    // Vérifier si l'utilisateur a déjà liké
    useEffect(() => {
        if (user) {
            checkIfLiked(postId, user.uid).then(setLiked);
        }
    }, [postId, user]);

    // Incrémenter les vues une seule fois au chargement
    useEffect(() => {
        if (!viewIncremented) {
            incrementViews(postId).then((newViews) => {
                setViews(newViews);
                setViewIncremented(true);
            });
        }
    }, [postId, viewIncremented]);

    const handleLike = async () => {
        if (!user) {
            alert("Vous devez être connecté pour aimer un article");
            return;
        }

        const result = await toggleLike(postId, user.uid);
        setLiked(result.liked);
        setLikes(result.count);
    };

    return (
        <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-500 sm:gap-3 dark:text-zinc-400">
            <div className="flex items-center gap-1 rounded-full border border-zinc-200 px-2.5 py-1.5 dark:border-zinc-800">
                <Eye className="h-4 w-4" />{views}
            </div>
            <button
                type="button"
                onClick={handleLike}
                disabled={!user}
                className={`flex items-center gap-1 rounded-full border px-2.5 py-1.5 transition ${
                    liked
                        ? "border-indigo-500 bg-indigo-50 text-indigo-600 dark:border-indigo-500/40 dark:bg-indigo-500/10 dark:text-indigo-300"
                        : "border-zinc-200 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:hover:border-zinc-700 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                }`}
            >
                <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />{likes}
            </button>
            <a href="#comments" className="flex items-center gap-1 rounded-full border border-zinc-200 px-2.5 py-1.5 transition hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:hover:border-zinc-700 dark:hover:text-white">
                <MessageCircle className="h-4 w-4" />{commentCount}
            </a>
            <ShareMenu
                url={typeof window !== 'undefined' ? window.location.href : ''}
                title={title}
                description={excerpt}
            />
        </div>
    );
}
