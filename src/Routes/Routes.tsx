import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../Layout/MainLayout/MainLayout";
import Feed from "../Pages/Feed/Feed";
import NotFound from "../Pages/NotFound/NotFound";
import AuthLayout from "../Layout/AuthLayout/AuthLayout";
import Login from "../Pages/Login/Login";
import Signup from "../Pages/Signup/Signup";
import UserLayout from "../Layout/UserLayout/UserLayout";
import Profile from "../Pages/Profile/Profile";
import Setting from "../Pages/Setting/Setting";
import Notifications from "../Pages/Notifications/Notifications";

export const router = createBrowserRouter([
  {
    path: "",
    element: <MainLayout />,
    children: [
      {
        path: "feed",
        element: <Feed />,
      },
      { path: "", element: <Feed /> },
      { path: "*", element: <NotFound /> },
    ],
  },
  {
    path: "auth",
    element: <AuthLayout />,
    children: [
      { path: "", element: <Login /> },
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },
      { path: "*", element: <NotFound /> },
    ],
  },
  {
    path: "user",
    element: <UserLayout />,
    children: [
      { path: "profile", element: <Profile /> },
      { path: "setting", element: <Setting /> },
      { path: "notifications", element: <Notifications /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default router;
