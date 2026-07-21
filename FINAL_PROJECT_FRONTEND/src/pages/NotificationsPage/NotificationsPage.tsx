import { useEffect, useState } from "react";
import { getNotifications } from "../../shared/API/api";
import cls from "./NotificationsPage.module.css";

const NotificationsPage = () => {

    const [notifications, setNotifications] = useState<any[]>([]);

    useEffect(() => {
        getNotifications()
            .then(res => setNotifications(res.data));
    }, []);

    return (
    <div className={cls.notifications}>
        <h3>Notifications</h3>

        {
            notifications.length === 0 ? (
                <p className={cls.empty}>
                    No notifications yet
                </p>
            ) : (
                notifications.map((item) => (
                    <div
                        className={cls.notification}
                        key={item._id}
                    >

                        <img
                            src={
                                item.from.avatar ||
                                "https://www.svgrepo.com/show/452030/avatar-default.svg"
                            }
                            alt="avatar"
                        />

                        <span>
                            <b>{item.from.username}</b>

                            {item.type === "like" &&
                                " liked your post ❤️"
                            }

                            {item.type === "follow" &&
                                " started following you"
                            }
                        </span>

                    </div>
                ))
            )
        }

    </div>
)
}

export default NotificationsPage;