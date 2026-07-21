import User from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";

export const register = async (req, res) => {
    try {
        const { email, fullname, username, password } = req.body;

        if (!email || !fullname || !username || !password) {
            return res.status(400).json({ message: "Заполните все поля" });
        }

        const existingUser = await User.findOne({ $or: [{ email }, { username }] });
        if (existingUser) {
            return res.status(409).json({ message: "Пользователь с таким email или username уже существует" });
        }

        const user = await User.create({ email, fullname, username, password });
        const token = generateToken(user._id);

        res.status(201).json({ user, token });
    } catch (error) {
        res.status(500).json({ message: "Ошибка регистрации", error: error.message });
    }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("Email:", email);

    const user = await User.findOne({ email });

    console.log("User from DB:", user);

    if (!user) {
      return res.status(401).json({ message: "Неверный email или пароль" });
    }

    const isMatch = await user.comparedPassword(password);

    console.log("Password match:", isMatch);

    if (!isMatch) {
      return res.status(401).json({ message: "Неверный email или пароль" });
    }

    const token = generateToken(user._id);

    res.status(200).json({ user, token });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Ошибка авторизации",
      error: error.message
    });
  }
};

export const followUser = async (req, res) => {
    try {
        const myId = req.user.id;     
        const userId = req.params.id;  

        if (myId === userId) {
            return res.status(400).json({
                message: "Нельзя подписаться на самого себя"
            });
        }

        const me = await User.findById(myId);
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: "Пользователь не найден"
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
        res.status(500).json(err);
    }
};

