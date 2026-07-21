import axios from "axios";

export interface IUser {
    _id: string;
    email: string;
    fullname: string;
    username: string;
    avatar?: string;
    website: string;
    bio: string;
    followers?: string[];
    following?: string[];
}

export interface IAuthor {
    _id: string;
    fullname: string;
    username: string;
    avatar?: string;
}

export interface IUserResponce {
    token?: string;
    user: IUser;
}

export const api = axios.create({
    baseURL: "http://localhost:3000"
});

export function register(
    email: string,
    fullname: string,
    username: string,
    password: string
) {
    return api.post<IUser>("/auth/register", {
        email,
        fullname,
        username,
        password
    });
}

export function getUsers() {
    return api.get<IUser[]>("/users");
}

export function login(email: string, password: string) {
    return api.post<IUserResponce>("/auth/login", {
        email,
        password
    });
}

export interface IPost {
    _id: string;
    author: IAuthor;
    image: string;
    caption: string;
    likes: string[];
    createdAt: string;
    updatedAt: string;
}

export function getPosts() {
    return api.get<IPost[]>("/posts");
}

export function createPost(image: string, caption: string) {
    return api.post("/posts", {
        image,
        caption
    });
}

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export function uploadImage(file: File) {
    const formData = new FormData();

    formData.append("image", file);

    return api.post("/posts/upload", formData, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    });
}

export function followUser(id: string) {
    return api.post(`/users/${id}/follow`);
}

export function likePost(id: string) {
    return api.post(`/posts/${id}/like`);
}

export function getNotifications() {
    return api.get("/notifications");
}