import { createBrowserRouter } from "react-router";
import Main from "../Layout/Main";
import Home from "../pages/Home/Home";
import SignUp from "../pages/SignUp/SignUp";
import Login from "../pages/Login/Login";
import AllProducts from "../pages/Products/AllProducts";
import CreateAccount from "../pages/Accounts/CreateAccount";
import PrivateRoutes from "./PrivateRoutes";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Main></Main>,
        children:[
            {
                path: "/",
                element: <Home></Home>
            },
            {
                path: "/signup",
                element: <SignUp></SignUp>
            },
            {
                path: "/login",
                element: <Login></Login>
            },
            {
                path: "/allproducts",
                element: <AllProducts></AllProducts>
            },
            {
                path: "/create-account",
                element: <CreateAccount></CreateAccount>
            }
        ]
    },

    {
        path: "dashboard",
        element: <PrivateRoutes></PrivateRoutes>
    }
])