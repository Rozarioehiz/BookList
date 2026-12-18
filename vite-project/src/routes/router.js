import {createBrowserRouter} from "react-router";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Signup/>,
    },

    {
        path: "signup",
        element: <Signup/>
    },

    {
        path: "login",
        element: <Login/>
    },
    {
        path: "booklist",
        element: <BookList/>
    }
])