import { Route, Routes, useLocation } from "react-router-dom"
import { useEffect, useState } from "react"
import SideBar from "../widgets/sidebar/Sidebar"
import Footer from "../widgets/footer/Footer"
import Drawer from "../widgets/drawer/Drawer"
import AppRouter from "./providers/router/AppRouter"
import ProtectedRoute from "../shared/config/ProtecterRoute"
import PublicRoute from "../shared/config/PublicRoute"
import UserForm from "../pages/UserForm/UserForm"
import cls from "./styles/App.module.css"
import CreatePage from "../pages/CreatePage/CreatePage"


function App() {

    const [openedDrawer, setOpenedDrawer] = useState<
        "search" | "notifications" | null
    >(null)
    const [isCreateOpen, setIsCreateOpen] = useState(false)


    const location = useLocation()

    const hideSidebar = location.pathname === "/"
    const hideFooter = location.pathname === "/"

    useEffect(() => {
        setOpenedDrawer(null)
        setIsCreateOpen(false)
    }, [location.pathname])


    return (
        <div className={cls.app}>

            <div className={cls.layout}>

                {!hideSidebar && (
                    <SideBar
                        setOpenedDrawer={setOpenedDrawer}
                        setIsCreateOpen={setIsCreateOpen}
                    />
                )}

                <main className={cls.content}>

                    <Routes>

                        <Route element={<PublicRoute />}>
                            <Route
                                path="/"
                                element={<UserForm />}
                            />
                        </Route>


                        <Route element={<ProtectedRoute />}>
                            <Route
                                path="/*"
                                element={<AppRouter />}
                            />
                        </Route>

                    </Routes>

                </main>


                {openedDrawer && (
                    <Drawer
                        openedDrawer={openedDrawer}
                        setOpenedDrawer={setOpenedDrawer}
                    />
                )}

            </div>


            {!hideFooter && (
                <Footer
                    setOpenedDrawer={setOpenedDrawer}
                />
            )}

            {isCreateOpen && (
                <CreatePage
                    onClose={() => setIsCreateOpen(false)}
                />
            )}


        </div>
    )
}


export default App