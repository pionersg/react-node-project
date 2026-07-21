import Post from "../models/Post.js";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import Notification from "../models/Notification.js";
import { s3 } from "../config/aws.js"

export const createPost = async (req, res) => {
    try {
        const { image, caption } = req.body;

        const post = await Post.create({
            author: req.userId,
            image,
            caption,
        });

        res.status(201).json(post);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const getPosts = async (req, res) => {
    try {
        const posts = await Post.find()
            .populate("author", "username fullname avatar")
            .populate({
                path: "comments",
                populate: {
                    path: "author",
                    select: "username fullname avatar"
                }
            });

        const validPosts = posts.filter(
            (post) => post.author !== null
        );

        res.json(validPosts);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const uploadImage = async (req, res) => {
    try {
        console.log("FILE:", req.file);

        if (!req.file) {
            return res.status(400).json({
                message: "Image is required"
            });
        }

        const fileName = `${Date.now()}-${req.file.originalname}`;

        await s3.send(
            new PutObjectCommand({
                Bucket: process.env.AWS_BUCKET,
                Key: fileName,
                Body: req.file.buffer,
                ContentType: req.file.mimetype,
            })
        );

        const imageUrl =
            `https://${process.env.AWS_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${fileName}`;

        res.json({
            url: imageUrl
        });

    } catch (err) {
        console.error("UPLOAD ERROR:", err);
        res.status(500).json({
            message: err.message
        });
    }
};

export const likePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        const userId = req.userId;

        const liked = post.likes.includes(userId);

        if (liked) {
            post.likes.pull(userId);
        } else {
            post.likes.push(userId);

            // создаём уведомление только при новом лайке
            if (post.author.toString() !== userId.toString()) {
                await Notification.create({
                    user: post.author,
                    from: userId,
                    type: "like",
                    post: post._id
                });
            }
        }

        await post.save();

        res.json({
            liked: !liked,
            likesCount: post.likes.length
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};