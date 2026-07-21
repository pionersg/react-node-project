import { useEffect, useState } from "react"
import cls from "./SearchPage.module.css"
import { getUsers } from "../../shared/API/api"
import { Link } from "react-router-dom";

const SearchPage = () => {
    const [search, setSearch] = useState("")
    const [users, setUsers] = useState<any[]>([])

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await getUsers()
                setUsers(response.data)
            } catch (err) {
                console.log(err);
            }
        }

        fetchUsers()

    }, [])

    const filteredUsers = users.filter((user) => {
        const value = search.toLowerCase().trim();

        if (!value) {
            return false;
        }

        return user.username.toLowerCase().includes(value);
    });

    return (
        <div className={cls.search}>
            <h3>Search</h3>
            <input type="text" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
            <div className={cls.users__list}>
                {filteredUsers.map((item) => (
                    <li key={item._id}>
                        <Link
                            to={`/profile/${item._id}`}
                            className={cls.user}
                        >
                            <img
                                src="https://www.svgrepo.com/show/452030/avatar-default.svg"
                                alt="avatar"
                            />
                            <span>{item.username}</span>
                        </Link>
                    </li>
                ))}
            </div>
        </div>
    )
}

export default SearchPage