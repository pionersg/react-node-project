import { Router } from "express";
import { createPost, getPosts, likePost, uploadImage } from "../controllers/postController.js";
import { authentificate } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = Router();

router.get("/", getPosts);
router.post("/", authentificate, createPost);
router.post("/upload", upload.single("image"), uploadImage);
router.post("/:id/like", authentificate, likePost);

export default router;