import { useEffect, useState } from "react"
import cls from "./ExplorePage.module.css"
import { getPosts, type IPost } from "../../shared/API/api"
import PostModal from "../../widgets/postmodal/PostModal"

const ExplorePage = () => {
    const [items, setItems] = useState<IPost[]>([])
    const [selectedPost, setSelectedPost] = useState<IPost | null>(null);

    const load = async () => {
        try {
            const { data } = await getPosts()
            setItems(data)
            console.log(data)

        } catch (err) {
            console.log(err)
            setItems([])
        }
    }

    useEffect(() => {
        load();
    }, []);

    return (
        <><div className={cls.explore}>
            {
                items.map((item) => (
                    <div className={cls.image} onClick={() => setSelectedPost(item)}>
                        <img src={item.image} alt="" />
                    </div>
                ))
            }
        </div>
            {selectedPost && (
                <PostModal
                    post={selectedPost}
                    onClose={() => setSelectedPost(null)}
                />
            )}
        </>
    )
}

export default ExplorePage