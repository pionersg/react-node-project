import EditProfilePage from "../../pages/EditProfilePage/EditProfilePage.tsx"
import ExplorePage from "../../pages/ExplorePage/ExplorePage.tsx"
import HomePage from "../../pages/HomePage/HomePage.tsx"
import MessagesPage from "../../pages/MessagesPage/MessagesPage.tsx"
import NotFoundPage from "../../pages/NotFoundPage/NotFoundPage.tsx"
import NotificationsPage from "../../pages/NotificationsPage/NotificationsPage.tsx"
import ProfilePage from "../../pages/ProfilePage/ProfilePage.tsx"
import SearchPage from "../../pages/SearchPage/SearchPage.tsx"
import UserForm from "../../pages/UserForm/UserForm.tsx"

export const AppRoutes = {
    USER_FORM: "user_form",
    HOME: "home",
    SEARCH: "search",
    EXPLORE: "explore",
    MESSAGES: "messages",
    NOTIFICATIONS: "notifications",
    CREATE: "create",
    MY_PROFILE: "my_profile",
    USER_PROFILE: "user_profile",
    EDIT_PROFILE: "edit_profile",
    NOT_FOUND: "not_found"
}

export const RoutePath = {
    [AppRoutes.USER_FORM]: "/",
    [AppRoutes.HOME]: "/home",
    [AppRoutes.SEARCH]: "/search",
    [AppRoutes.EXPLORE]: "/explore",
    [AppRoutes.MESSAGES]: "/messages",
    [AppRoutes.NOTIFICATIONS]: "/notifications",
    [AppRoutes.CREATE]: "/create",
    [AppRoutes.MY_PROFILE]: "/profile",
    [AppRoutes.USER_PROFILE]: "/profile/:id",
    [AppRoutes.EDIT_PROFILE]: "/edit_profile",
    [AppRoutes.NOT_FOUND]: "/*"
}

export const routeConfig = {
    [AppRoutes.USER_FORM]: {
        path: RoutePath.user_form,
        element: <UserForm />,
        auth: false,
    },
    [AppRoutes.HOME]: {
        path: RoutePath.home,
        element: <HomePage />,
        auth: true,
    },
    [AppRoutes.SEARCH]: {
        path: RoutePath.search,
        element: <SearchPage />,
        auth: true,
    },
    [AppRoutes.EXPLORE]: {
        path: RoutePath.explore,
        element: <ExplorePage />,
        auth: true,
    },
    [AppRoutes.MESSAGES]: {
        path: RoutePath.messages,
        element: <MessagesPage />,
        auth: true,
    },
    [AppRoutes.NOTIFICATIONS]: {
        path: RoutePath.notifications,
        element: <NotificationsPage />,
        auth: true,
    },
    [AppRoutes.MY_PROFILE]: {
        path: RoutePath.my_profile,
        element: <ProfilePage />,
        auth: true,
    },
    [AppRoutes.USER_PROFILE]: {
        path: RoutePath.user_profile,
        element: <ProfilePage />,
        auth: true,
    },
     [AppRoutes.EDIT_PROFILE]: {
        path: RoutePath.edit_profile,
        element: <EditProfilePage />,
        auth: true,
    },
    [AppRoutes.NOT_FOUND]: {
        path: RoutePath.not_found,
        element: <NotFoundPage />,
        auth: true,
    }
}