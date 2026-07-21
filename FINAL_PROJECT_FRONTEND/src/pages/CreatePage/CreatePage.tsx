import { useState } from "react";
import cls from "./CreatePage.module.css";
import share from "../../shared/assets/share.svg"

import { createPost, uploadImage } from "../../shared/API/api";

const CreatePage= ({ onClose }) => {
    const [caption, setCaption] = useState("");
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState("");

    const handleCreate = async () => {
        console.log("Share clicked");
        if (!file || !caption) return;

        try {
            const uploadRes = await uploadImage(file);

            await createPost(uploadRes.data.url, caption);

            setCaption("");
            setFile(null);
            setPreview("");

            onClose();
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
                    <h2>Create new post</h2>

                    <button
                        className={cls.close}
                        onClick={onClose}
                    >
                        ✕
                    </button>
                </div>

                <div className={cls.content}>
                    <div className={cls.left}>
                        {preview ? (
                            <img
                                src={preview}
                                alt=""
                                className={cls.preview}
                            />
                        ) : (
                            <label className={cls.upload}>
                                <input
                                    type="file"
                                    accept="image/*"
                                    hidden
                                    onChange={(e) => {
                                        const image = e.target.files?.[0];

                                        if (image) {
                                            setFile(image);
                                            setPreview(
                                                URL.createObjectURL(image)
                                            );
                                        }
                                    }}
                                />

                                <span><img src={share} alt="" /></span>
                            </label>
                        )}
                    </div>

                    <div className={cls.right}>
                        <textarea
                            placeholder="Write a caption..."
                            value={caption}
                            onChange={(e) => setCaption(e.target.value)}
                        />

                        <button
                            className={cls.shareBtn}
                            onClick={handleCreate}
                        >
                            Share
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreatePage;