import dotenv from "dotenv"
import express from "express"
import cors from "cors"
import authRoutes from "./routes/authRoutes.js"
import postRoutes from "./routes/postRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import User from "./models/User.js"
import { authentificate } from "./middleware/auth.js"
import notificationRoutes from "./routes/NotificationRoutes.js"
import commentRoutes from "./routes/commentRoutes.js";

dotenv.config()

const PORT = process.env.PORT || 3000
const app = express()

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
    res.status(200).json({
        message: "hello server"
    })
})

app.use("/auth", authRoutes)
app.use("/posts", postRoutes)
app.use("/users", userRoutes);
app.use("/notifications", notificationRoutes);
app.use("/api/comments",commentRoutes);
app.get("/auth/me", authentificate, async (req, res) => {
    try {
        const userId = req.userId

        const user = await User.findById(userId)

        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }

        res.json(user)

    } catch (err) {
        console.log(err)
        res.status(500).json({ message: "Server error" })
    }
})


export default app