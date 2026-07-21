import { useEffect, useState } from "react";
import cls from "./Sidebar.module.css";
import logo from "../../shared/assets/logo.svg";
import homeimg from "../../shared/assets/home_img.svg";
import searchimg from "../../shared/assets/search_img.svg";
import exploreimg from "../../shared/assets/explore_img.svg";
import messageimg from "../../shared/assets/message_img.svg";
import likeimg from "../../shared/assets/like_img.svg";
import createimg from "../../shared/assets/create_img.svg";
import { NavLink, useNavigate } from "react-router-dom";
import { RoutePath } from "../../shared/config/routeConfig";
import { api } from "../../shared/API/api";


const SideBar = ({ setOpenedDrawer, setIsCreateOpen }) => {

    const navigate = useNavigate();

    const [avatar, setAvatar] = useState("");


    useEffect(() => {
        api.get("/auth/me")
            .then((res) => {
                setAvatar(res.data.avatar || "");
            })
            .catch((err) => {
                console.log(err);
            });
    }, []);


    const getLinkClass = ({ isActive }) =>
        isActive ? `${cls.link} ${cls.active}` : cls.link;


    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate(RoutePath.user_form);
    };


    return (
        <aside className={cls.sidebar}>

            <NavLink className={cls.logo} to={RoutePath.home}>
                <img src={logo} alt="" />
            </NavLink>


            <nav className={cls.navbar}>

                <NavLink className={getLinkClass} to={RoutePath.home}>
                    <img src={homeimg} alt="" />
                    Home
                </NavLink>


                <button
                    className={cls.link__search}
                    onClick={() => setOpenedDrawer("search")}
                >
                    <img src={searchimg} alt="" />
                    Search
                </button>


                <NavLink className={getLinkClass} to={RoutePath.explore}>
                    <img src={exploreimg} alt="" />
                    Explore
                </NavLink>


                <NavLink className={getLinkClass} to={RoutePath.messages}>
                    <img src={messageimg} alt="" />
                    Messages
                </NavLink>


                <button
                    className={cls.link__notif}
                    onClick={() => setOpenedDrawer("notifications")}
                >
                    <img src={likeimg} alt="" />
                    Notifications
                </button>


                <button
                    className={cls.link__create}
                    onClick={() => setIsCreateOpen(true)}
                >
                    <img src={createimg} alt="" />
                    Create
                </button>


                <NavLink 
                    className={getLinkClass} 
                    to={RoutePath.my_profile}
                >
                    <img
                        className={cls.profileAvatar}
                        src={
                            avatar ||
                            "https://www.svgrepo.com/show/452030/avatar-default.svg"
                        }
                        alt=""
                    />

                    My Profile
                </NavLink>


                <button 
                    className={cls.logoutBtn} 
                    onClick={handleLogout}
                >
                    Log out
                </button>

            </nav>
        </aside>
    );
};


export default SideBar;