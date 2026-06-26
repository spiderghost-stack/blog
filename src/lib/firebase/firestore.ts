import { collection, addDoc, deleteDoc, doc, getDoc, getDocs, query, updateDoc, where } from "firebase/firestore";
import { db } from "@/src/lib/firebase/config";
import type { Post } from "@/src/types";

export async function createPost(post: Omit<Post, "id">) {
    return addDoc(collection(db, "posts"), post);
}

export async function getPosts() {
    const snapshot = await getDocs(collection(db, "posts"));
    return snapshot.docs.map((docSnapshot) => ({ id: docSnapshot.id, ...docSnapshot.data() }));
}

export async function getPostById(id: string) {
    const snapshot = await getDoc(doc(db, "posts", id));
    return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
}

export async function updatePost(id: string, updates: Partial<Post>) {
    await updateDoc(doc(db, "posts", id), updates);
}

export async function deletePost(id: string) {
    await deleteDoc(doc(db, "posts", id));
}

export async function getPostsByAuthor(authorId: string) {
    const q = query(collection(db, "posts"), where("authorId", "==", authorId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnapshot) => ({ id: docSnapshot.id, ...docSnapshot.data() }));
}
