import SearchPage from "../../pages/SearchPage/SearchPage"
import NotificationsPage from "../../pages/NotificationsPage/NotificationsPage"
import cls from "./Drawer.module.css"


const Drawer = ({openedDrawer, setOpenedDrawer}) => {

    return (
        <div className={cls.drawerWrapper}>

            <div 
                className={cls.backdrop}
                onClick={() => setOpenedDrawer(null)}
            />


            <div className={cls.drawer}>

                <button
                    className={cls.closeBtn}
                    onClick={() => setOpenedDrawer(null)}
                >
                    ✕
                </button>


                {openedDrawer === "search" &&
                    <SearchPage />
                }


                {openedDrawer === "notifications" &&
                    <NotificationsPage />
                }

            </div>

        </div>
    )
}


export default Drawer