import { useEffect, useState } from "react";
import cls from "./EditProfilePage.module.css";
import { api, uploadImage } from "../../shared/API/api";

const EditProfilePage = () => {
    const [form, setForm] = useState({
        username: "",
        website: "",
        bio: "",
        avatar: "",
    });

    const [avatarFile, setAvatarFile] = useState<File | null>(null);

    useEffect(() => {
        api.get("/auth/me").then((res) => {
            setForm({
                username: res.data.username,
                website: res.data.website || "",
                bio: res.data.bio || "",
                avatar: res.data.avatar || "",
            });
        });
    }, []);


    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const image = e.target.files?.[0];

        if (image) {
            setAvatarFile(image);

            // сразу показываем превью
            setForm({
                ...form,
                avatar: URL.createObjectURL(image),
            });
        }
    };


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {

            let avatarUrl = form.avatar;


            // если выбрали новую фотку — загружаем
            if (avatarFile) {
                const uploadRes = await uploadImage(avatarFile);
                avatarUrl = uploadRes.data.url;
            }


            await api.put("/users/profileedit", {
                ...form,
                avatar: avatarUrl,
            });


            alert("Profile updated");

        } catch (error) {
            console.log(error);
            alert("Update failed");
        }
    };


    return (
        <div className={cls.container}>
            <form className={cls.form} onSubmit={handleSubmit}>

                <h2>Edit profile</h2>


                <div className={cls.header}>

                    <div className={cls.userInfo}>

                        <img
                            className={cls.avatar}
                            src={
                                form.avatar ||
                                "https://www.svgrepo.com/show/452030/avatar-default.svg"
                            }
                            alt=""
                        />


                        <div>
                            <h3>{form.username}</h3>
                            <p>{form.bio || "Your bio"}</p>
                        </div>

                    </div>


                    <label className={cls.photoBtn}>
                        New photo

                        <input
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={handleAvatarChange}
                        />

                    </label>

                </div>


                <label>
                    Username
                    <input
                        value={form.username}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                username: e.target.value
                            })
                        }
                    />
                </label>


                <label>
                    Website
                    <input
                        value={form.website}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                website: e.target.value
                            })
                        }
                    />
                </label>


                <label>
                    About
                    <textarea
                        value={form.bio}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                bio: e.target.value
                            })
                        }
                    />
                </label>


                <button className={cls.saveBtn}>
                    Save
                </button>

            </form>
        </div>
    );
};

export default EditProfilePage;