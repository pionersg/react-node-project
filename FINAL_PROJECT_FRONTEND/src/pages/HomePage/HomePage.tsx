import { useEffect, useState } from "react"
import cls from "./HomePage.module.css"
import { api, getPosts, likePost, type IPost, type IUser } from "../../shared/API/api";
import { formatDistanceToNow } from "date-fns";
import like from "../../shared/assets/like.svg"
import comment from "../../shared/assets/comment.svg"
import { Link } from "react-router-dom";
import PostModal from "../../widgets/postmodal/PostModal";

const HomePage = () => {

    const [items, setItems] = useState<IPost[]>([])
    const [selectedPost, setSelectedPost] = useState<IPost | null>(null);
    const [currentUser, setCurrentUser] = useState<IUser | null>(null);

    const load = async () => {
        try {
            const postsRes = await getPosts();
            const meRes = await api.get<IUser>("/auth/me");

            const me = meRes.data;
            const posts = postsRes.data.sort(
                (a, b) =>
                    new Date(b.createdAt).getTime() -
                    new Date(a.createdAt).getTime()
            );

            setCurrentUser(me);
            setItems(posts);

        } catch (err) {
            console.log(err);
        }
    };

    const handleLike = async (id: string) => {
    try {
        await likePost(id);
        load();
    } catch (err) {
        console.log(err);
    }
};


    useEffect(() => {
        load();
    }, []);

    return (
        <div className={cls.container}>
            {
                items.map((item) => (
                    <div className={cls.posts}>
                        <div className={cls.posts__info}>
                            <span className={cls.user__info}>
                                <img
                                    src={
                                        item.author.avatar ??
                                        "https://www.svgrepo.com/show/452030/avatar-default.svg"
                                    }
                                    alt={item.author.fullname}
                                />

                                <Link to={`/profile/${item.author._id}`}>
                                    {item.author.fullname}
                                </Link>
                            </span>
                            <span> •{formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}•</span>
                            <button>follow</button>
                        </div>
                        <div className={cls.posts__content}>
                            <div className={cls.posts__photo}>
                                <img src={item.image} alt="" onClick={() => setSelectedPost(item)} />
                            </div>
                            <div className={cls.posts__comments}>
                                <img
                                    className={
                                        currentUser &&
                                            item.likes.includes(currentUser._id)
                                            ? cls.liked
                                            : ""
                                    }
                                    src={like}
                                    alt="like"
                                    onClick={() => handleLike(item._id)}
                                />

                                <img src={comment} alt="comment" />

                                <p>{item.likes.length} likes</p>

                                <p>Comments</p>

                                <a href="#">
                                    See all comments...
                                </a>
                            </div>
                        </div>
                    </div>
                ))
            }
            {selectedPost && (
                <PostModal
                    post={selectedPost}
                    onClose={() => setSelectedPost(null)}
                />
            )}
        </div>
    )
}

export default HomePage