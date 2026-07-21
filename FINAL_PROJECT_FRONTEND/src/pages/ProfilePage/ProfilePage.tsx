import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api, getPosts, followUser, type IPost, type IUser, } from "../../shared/API/api";
import cls from "./ProfilePage.module.css";
import PostModal from "../../widgets/postmodal/PostModal";
import { Link } from "react-router-dom";

const ProfilePage = () => {
    const { id } = useParams();

    const [items, setItems] = useState<IPost[]>([]);
    const [currentUser, setCurrentUser] = useState<IUser | null>(null);
    const [profileUser, setProfileUser] = useState<IUser | null>(null);
    const [selectedPost, setSelectedPost] = useState<IPost | null>(null);

    const isMyProfile = currentUser?._id === profileUser?._id;

    const isFollowing =
    !!currentUser &&
    !!profileUser &&
    profileUser.followers?.includes(currentUser._id);

    const handleFollow = async () => {
        if (!profileUser) return;

        await followUser(profileUser._id);

        load();
    };

    const load = async () => {
        try {
            const postsRes = await getPosts();
            const posts = postsRes.data;

            const meRes = await api.get<IUser>("/auth/me");
            const me = meRes.data;

            setCurrentUser(me);

            let userToShow: IUser;

            if (id) {
                const profileRes = await api.get<IUser>(`/users/${id}`);
                userToShow = profileRes.data;
            } else {
                userToShow = me;
            }

            setProfileUser(userToShow);

            const userPosts = posts
                .filter((post) => post.author._id === userToShow._id)
                .sort(
                    (a, b) =>
                        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
                );

            setItems(userPosts);

        } catch (err) {
            console.log(err);
            setItems([]);
        }
    };

    useEffect(() => {
        load();
    }, [id]);

    if (!profileUser) {
        return <p>Loading...</p>;
    }

    return (
        <div className={cls.container}>
            <div className={cls.profile__head}>

                <div className={cls.head__left}>
                    <img
                        src={
                            profileUser.avatar ||
                            "https://www.svgrepo.com/show/452030/avatar-default.svg"
                        }
                    />
                </div>


                <div className={cls.head__right}>

                    <div className={cls.head__name}>
                        <p>{profileUser.username}</p>

                        {isMyProfile ? (
                            <Link to="/edit_profile">
                                <button>Edit Profile</button>
                            </Link>
                        ) : (
                            <>
                                <button onClick={handleFollow}>
                                    {isFollowing ? "Following" : "Follow"}
                                </button>

                                <button>
                                    Message
                                </button>
                            </>
                        )}
                    </div>


                    <div className={cls.head__info}>

                        <div className={cls.head__stats}>
                            <p>
                                <b>{items.length}</b> posts
                            </p>
                        </div>


                        <div className={cls.head__stats}>
                            <p>
                                <b>{profileUser.followers?.length || 0}</b> followers
                            </p>
                        </div>


                        <div className={cls.head__stats}>
                            <p>
                               <b>{profileUser.following?.length || 0}</b> following
                            </p>
                        </div>

                    </div>


                    <div className={cls.head__descr}>

                        <h3>{profileUser.fullname}</h3>

                        {profileUser.website && (
                            <a
                                href={profileUser.website}
                                target="_blank"
                                rel="noreferrer"
                            >
                                {profileUser.website}
                            </a>
                        )}

                        <p>{profileUser.bio}</p>

                    </div>

                </div>

            </div>


            <div className={cls.profile__foot}>

                {items.length === 0 ? (
                    <p>
                        Данный пользователь еще не добавил ни одного поста
                    </p>
                ) : (

                    items.map((item) => (

                        <div
                            className={cls.posts}
                            key={item._id}
                        >
                            <img
                                src={item.image}
                                alt={item.caption}
                                onClick={() => setSelectedPost(item)}
                            />

                            <p>
                                {item.caption}
                            </p>

                        </div>

                    ))

                )}

            </div>
            {selectedPost && (
                <PostModal
                    post={selectedPost}
                    onClose={() => setSelectedPost(null)}
                />
            )}

        </div>
    );
};

export default ProfilePage;