import express from "express";
import { addComment } from "../controllers/commentController.js";
import { authentificate } from "../middleware/auth.js";

const router = express.Router();


router.post(
    "/:postId",
    authentificate,
    addComment
);


export default router;