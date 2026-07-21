import Comment from "../models/Comments.js";
import Post from "../models/Post.js";


export const addComment = async(req,res)=>{
    try {

        const {text} = req.body;

        const comment = await Comment.create({
            post:req.params.postId,
            author:req.userId,
            text
        });


        await Post.findByIdAndUpdate(
            req.params.postId,
            {
                $push:{
                    comments:comment._id
                }
            }
        );


        const populatedComment = await comment.populate(
            "author",
            "username fullname avatar"
        );


        res.status(201).json(populatedComment);


    } catch(err){

        res.status(500).json({
            message:err.message
        });

    }
};