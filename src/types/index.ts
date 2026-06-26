export type UserRole = "admin" | "user";
export type PostStatus = "draft" | "published";

export interface UserProfile {
    id: string;
    name: string;
    email: string;
    avatar: string;
    bio: string;
    role: UserRole;
    createdAt: string;
}

export interface Post {
    id: string;
    title: string;
    slug: string;
    content: string;
    excerpt: string;
    coverImage: string;
    category: string;
    tags: string[];
    authorId: string;
    authorName: string;
    authorAvatar: string;
    views: number;
    likes: number;
    readingTime: number;
    status: PostStatus;
    createdAt: string;
    updatedAt: string;
}

export interface Comment {
    id: string;
    postId: string;
    userId: string;
    userName: string;
    content: string;
    createdAt: string;
}

export interface Bookmark {
    id: string;
    userId: string;
    postId: string;
    createdAt: string;
}
