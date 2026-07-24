import { collection, addDoc, deleteDoc, doc, getDoc, getDocs, query, updateDoc, where, setDoc } from "firebase/firestore";
import { db } from "@/src/lib/firebase/config";
import type { Post } from "@/src/types";

// Helper to convert Firestore Timestamps to strings
const serializeData = (data: any) => {
    const serialized = { ...data };
    if (serialized.ceateAt && typeof serialized.ceateAt.toDate === 'function') {
        serialized.ceateAt = serialized.ceateAt.toDate().toISOString();
    }
    if (serialized.createdAt && typeof serialized.createdAt.toDate === 'function') {
        serialized.createdAt = serialized.createdAt.toDate().toISOString();
    }
    if (serialized.updatedAt && typeof serialized.updatedAt.toDate === 'function') {
        serialized.updatedAt = serialized.updatedAt.toDate().toISOString();
    }
    return serialized;
};

export async function createPost(post: Omit<Post, "id">) {
    return addDoc(collection(db, "blog"), post);
}

export async function getPostBySlug(slug: string) {
    try {
        const q = query(collection(db, "blog"), where("slug", "==", slug));
        const snapshot = await getDocs(q);
        if (snapshot.empty) return null;
        const docSnapshot = snapshot.docs[0];
        return { id: docSnapshot.id, ...serializeData(docSnapshot.data()) } as Post & { id: string };
    } catch (error) {
        console.error("Error fetching post by slug:", error);
        return null;
    }
}

export async function getPosts() {
    try {
        const snapshot = await getDocs(collection(db, "blog"));
        return snapshot.docs.map((docSnapshot) => ({ id: docSnapshot.id, ...serializeData(docSnapshot.data()) }));
    } catch (error) {
        console.error("Error fetching posts:", error);
        return [];
    }
}

export async function getPostById(id: string) {
    try {
        const snapshot = await getDoc(doc(db, "blog", id));
        return snapshot.exists() ? { id: snapshot.id, ...serializeData(snapshot.data()) } : null;
    } catch (error) {
        console.error("Error fetching post by id:", error);
        return null;
    }
}

export async function updatePost(id: string, updates: Partial<Post>) {
    await updateDoc(doc(db, "blog", id), updates);
}

export async function deletePost(id: string) {
    await deleteDoc(doc(db, "blog", id));
}

export async function getPostsByAuthor(authorId: string) {
    try {
        const q = query(collection(db, "blog"), where("authorId", "==", authorId));
        const snapshot = await getDocs(q);
        return snapshot.docs.map((docSnapshot) => ({ id: docSnapshot.id, ...serializeData(docSnapshot.data()) }));
    } catch (error) {
        console.error("Error fetching posts by author:", error);
        return [];
    }
}

// Incrémenter les vues d'un article
export async function incrementViews(postId: string) {
    try {
        const postRef = doc(db, "blog", postId);
        const postSnap = await getDoc(postRef);
        if (postSnap.exists()) {
            const currentViews = postSnap.data().views || 0;
            await updateDoc(postRef, { views: currentViews + 1 });
            return currentViews + 1;
        }
        return 0;
    } catch (error) {
        console.error("Error incrementing views:", error);
        return 0;
    }
}

// Toggle like d'un article (1 like max par user)
export async function toggleLike(postId: string, userId: string) {
    try {
        const likeRef = doc(db, "likes", `${postId}_${userId}`);
        const likeSnap = await getDoc(likeRef);
        const postRef = doc(db, "blog", postId);
        const postSnap = await getDoc(postRef);

        if (!postSnap.exists()) return { liked: false, count: 0 };

        const currentLikes = postSnap.data().likes || 0;

        if (likeSnap.exists()) {
            // Unlike : supprimer le like et décrémenter
            await deleteDoc(likeRef);
            const newCount = Math.max(0, currentLikes - 1);
            await updateDoc(postRef, { likes: newCount });
            return { liked: false, count: newCount };
        } else {
            // Like : créer le document avec ID fixe (1 seul like par user)
            await setDoc(likeRef, {
                postId,
                userId,
                createdAt: new Date().toISOString(),
            });
            const newCount = currentLikes + 1;
            await updateDoc(postRef, { likes: newCount });
            return { liked: true, count: newCount };
        }
    } catch (error) {
        console.error("Error toggling like:", error);
        return { liked: false, count: 0 };
    }
}

// Vérifier si un utilisateur a liké un article
export async function checkIfLiked(postId: string, userId: string) {
    try {
        const q = query(
            collection(db, "likes"),
            where("postId", "==", postId),
            where("userId", "==", userId)
        );
        const snapshot = await getDocs(q);
        return !snapshot.empty;
    } catch (error) {
        console.error("Error checking like:", error);
        return false;
    }
}

// Obtenir les statistiques globales du site
export async function getGlobalStats() {
    try {
        const postsSnapshot = await getDocs(collection(db, "blog"));
        const posts = postsSnapshot.docs.map(doc => doc.data());

        const totalPosts = posts.length;
        const totalViews = posts.reduce((acc, post) => acc + (post.views || 0), 0);
        const totalReadTime = posts.reduce((acc, post) => acc + (post.readTime || post.readingTime || 0), 0);
        const avgReadTime = totalPosts > 0 ? Math.round(totalReadTime / totalPosts) : 0;

        // Compter les auteurs uniques
        const uniqueAuthors = new Set(posts.map(post => post.authorId)).size;

        return {
            totalPosts,
            totalViews,
            avgReadTime,
            uniqueAuthors,
        };
    } catch (error) {
        console.error("Error fetching global stats:", error);
        return {
            totalPosts: 0,
            totalViews: 0,
            avgReadTime: 0,
            uniqueAuthors: 0,
        };
    }
}

// Fonctions pour les commentaires
export async function addComment(postId: string, userId: string, userName: string, userAvatar: string, content: string) {
    try {
        const comment = {
            postId,
            userId,
            userName,
            userAvatar,
            content,
            createdAt: new Date().toISOString(),
        };

        const docRef = await addDoc(collection(db, "comments"), comment);

        // Incrémenter le compteur de commentaires du post
        const postRef = doc(db, "blog", postId);
        const postSnap = await getDoc(postRef);
        if (postSnap.exists()) {
            const currentCount = postSnap.data().commentsCount || 0;
            await updateDoc(postRef, { commentsCount: currentCount + 1 });
        }

        return { id: docRef.id, ...comment };
    } catch (error) {
        console.error("Error adding comment:", error);
        throw error;
    }
}

export async function getCommentsByPost(postId: string) {
    try {
        const q = query(
            collection(db, "comments"),
            where("postId", "==", postId)
        );
        const snapshot = await getDocs(q);
        return snapshot.docs.map((docSnapshot) => ({
            id: docSnapshot.id,
            ...serializeData(docSnapshot.data()),
        }));
    } catch (error) {
        console.error("Error fetching comments:", error);
        return [];
    }
}

export async function deleteComment(commentId: string, postId: string) {
    try {
        await deleteDoc(doc(db, "comments", commentId));

        // Décrémenter le compteur de commentaires du post
        const postRef = doc(db, "blog", postId);
        const postSnap = await getDoc(postRef);
        if (postSnap.exists()) {
            const currentCount = postSnap.data().commentsCount || 0;
            await updateDoc(postRef, { commentsCount: Math.max(0, currentCount - 1) });
        }
    } catch (error) {
        console.error("Error deleting comment:", error);
        throw error;
    }
}

// Fonctions pour le profil utilisateur
export async function getUserProfile(userId: string) {
    try {
        const docRef = doc(db, "userProfiles", userId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return { id: docSnap.id, ...serializeData(docSnap.data()) };
        }
        return null;
    } catch (error) {
        console.error("Error fetching user profile:", error);
        return null;
    }
}

export async function updateUserProfile(userId: string, data: { bio?: string; displayName?: string; photoURL?: string }) {
    try {
        const docRef = doc(db, "userProfiles", userId);
        const docSnap = await getDoc(docRef);

        const profileData = {
            ...data,
            updatedAt: new Date().toISOString(),
        };

        if (docSnap.exists()) {
            // Mettre à jour le profil existant
            await updateDoc(docRef, profileData);
        } else {
            // Créer un nouveau profil
            await addDoc(collection(db, "userProfiles"), {
                userId,
                ...profileData,
                createdAt: new Date().toISOString(),
            });
        }

        return profileData;
    } catch (error) {
        console.error("Error updating user profile:", error);
        throw error;
    }
}
