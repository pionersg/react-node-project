import cls from "./PostModal.module.css";
import { formatDistanceToNow } from "date-fns";
import like from "../../shared/assets/like.svg";
import comment from "../../shared/assets/comment.svg";
import { likePost } from "../../shared/API/api";
import { useState } from "react";
import axios from "axios";

const PostModal = ({ post, onClose }) => {

    const [liked, setLiked] = useState(false);
    const [likesCount, setLikesCount] = useState(post.likes.length);

    const [comments, setComments] = useState(post.comments || []);
    const [commentText, setCommentText] = useState("");



    const addComment = async () => {

        if (!commentText.trim()) return;


        try {

            const token = localStorage.getItem("token");


            const res = await axios.post(
                `http://localhost:3000/api/comments/${post._id}`,
                {
                    text: commentText
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            setComments(prev => [
                ...prev,
                res.data
            ]);


            setCommentText("");


        } catch (err) {

            console.log(err);

        }

    };





    const handleLike = async () => {

        try {

            const res = await likePost(post._id);


            setLiked(res.data.liked);

            setLikesCount(res.data.likesCount);


        } catch (err) {

            console.log(err);

        }

    };





    return (

        <div
            className={cls.overlay}
            onClick={onClose}
        >


            <div
                className={cls.modal}
                onClick={(e) => e.stopPropagation()}
            >



                <div className={cls.header}>

                    <span>
                        {post.author.fullname}
                    </span>


                    <button
                        className={cls.close}
                        onClick={onClose}
                    >
                        ✕
                    </button>


                </div>





                <div className={cls.content}>




                    <div className={cls.left}>

                        <img
                            src={post.image}
                            alt=""
                        />

                    </div>







                    <div className={cls.right}>



                        <div className={cls.author}>


                            <img
                                src="https://www.svgrepo.com/show/452030/avatar-default.svg"
                                alt=""
                            />


                            <span>
                                {post.author.fullname}
                            </span>


                        </div>







                        <div className={cls.caption}>

                            {post.caption}

                        </div>








                        {/* COMMENTS */}

                        <div className={cls.comments}>


                            <div className={cls.commentsList}>


                                {
                                    comments.length === 0 ? (

                                        <p className={cls.noComments}>
                                            No comments yet
                                        </p>


                                    ) : (


                                        comments.map((item) => (


                                            <div
                                                className={cls.comment}
                                                key={item._id}
                                            >

                                                <b>
                                                    {item.author?.fullname}
                                                </b>


                                                <span>
                                                    {item.text}
                                                </span>


                                            </div>


                                        ))

                                    )
                                }


                            </div>





                            <div className={cls.addComment}>


                                <input

                                    value={commentText}

                                    onChange={(e) =>
                                        setCommentText(e.target.value)
                                    }

                                    placeholder="Add a comment..."

                                />



                                <button
                                    onClick={addComment}
                                >
                                    Post
                                </button>


                            </div>



                        </div>









                        <div className={cls.footer}>


                            <div className={cls.actions}>


                                <img

                                    className={
                                        liked ? cls.liked : ""
                                    }

                                    src={like}

                                    alt="like"

                                    onClick={handleLike}

                                />




                                <img

                                    src={comment}

                                    alt="comment"

                                />


                            </div>






                            <p>
                                {likesCount} likes
                            </p>





                            <span>

                                {
                                    formatDistanceToNow(
                                        new Date(post.createdAt),
                                        {
                                            addSuffix: true
                                        }
                                    )
                                }

                            </span>



                        </div>



                    </div>



                </div>



            </div>



        </div>

    );

};


export default PostModal;