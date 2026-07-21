import express from "express";
import Notification from "../models/Notification.js";
import { authentificate } from "../middleware/auth.js";

const router = express.Router();

router.get("/", authentificate, async (req, res) => {
    try {
        const notifications = await Notification.find({
            user: req.userId
        })
        .populate("from", "username avatar")
        .populate("post");

        res.json(notifications);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

export default router;