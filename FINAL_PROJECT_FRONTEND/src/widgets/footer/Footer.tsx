import cls from "./Footer.module.css"
import { NavLink, useNavigate } from "react-router-dom"
import { RoutePath } from "../../shared/config/routeConfig"
import { useEffect } from "react"

const Footer = ({ setOpenedDrawer }) => {

    const navigate = useNavigate()
    const getLinkClass = ({ isActive }) =>
        isActive ? `${cls.link} ${cls.active}` : cls.link;

    useEffect(() => {
        setOpenedDrawer(false);
    }, [location.pathname]);

    return (
        <div className={cls.main}>
                <div className={cls.navbar}>
                    <NavLink className={getLinkClass} to={RoutePath.home}>Home</NavLink>
                    <button className={cls.link__search} onClick={() => setOpenedDrawer("search")}>Search</button>
                    <NavLink className={getLinkClass} to={RoutePath.explore}>Explore</NavLink>
                    <NavLink className={getLinkClass} to={RoutePath.messages}>Messages</NavLink>
                    <button className={cls.link__notif} onClick={() => setOpenedDrawer("notifications")}>Notifications</button>
                    <NavLink className={getLinkClass} to={RoutePath.create}>Create</NavLink>
                    <NavLink className={getLinkClass} to={RoutePath.my_profile}>My Profile</NavLink>
                </div>
                <p>© {new Date().getFullYear()} ICHgram</p>
        </div>
    )
}
 
export default Footer