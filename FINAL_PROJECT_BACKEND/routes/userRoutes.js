import express from "express";
import User from "../models/User.js";
import { authentificate } from "../middleware/auth.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const users = await User.find().select("-password");
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select("-password");

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json(user);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

router.put("/profileedit", authentificate, async (req, res) => {
    try {
        const { username, website, bio, avatar } = req.body;

        const user = await User.findById(req.userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        user.username = username;
        user.website = website;
        user.bio = bio;
        user.avatar = avatar;

        await user.save();

        res.json(user);

    } catch (err) {
        console.log(err);

        res.status(500).json({
            message: err.message,
        });
    }
});

router.post("/:id/follow", authentificate, async (req, res) => {
    try {
        const myId = req.userId;
        const userId = req.params.id;

        if (myId === userId) {
            return res.status(400).json({
                message: "You can't follow yourself",
            });
        }

        const me = await User.findById(myId);
        const user = await User.findById(userId);

        if (!me || !user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        const isFollowing = me.following.includes(userId);

        if (isFollowing) {
            me.following.pull(userId);
            user.followers.pull(myId);
        } else {
            me.following.push(userId);
            user.followers.push(myId);
        }

        await me.save();
        await user.save();

        res.json({
            following: !isFollowing,
        });

    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
});

export default router;