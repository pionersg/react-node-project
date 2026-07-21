import { Suspense, useCallback } from "react"
import PageLoader from "../../../shared/UI/PageLoader"
import { Route, Routes } from "react-router-dom"
import { routeConfig } from "../../../shared/config/routeConfig"

const AppRouter = () => {
    const renderWithWrapper = useCallback((route) => {
        const element = (
            <Suspense fallback={<PageLoader />}>{route.element}</Suspense>
        )
        return <Route 
        key={route.path}
        path={route.path}
        element={element}
        />
    }, [])

    return (
        <Routes>
            {
                Object.values(routeConfig).map(renderWithWrapper)
            }
        </Routes>
    )

}

export default AppRouter