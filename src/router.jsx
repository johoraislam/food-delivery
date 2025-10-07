import { createBrowserRouter } from "react-router"
import Home from "./pages/Home/Home"
import Main from "./components/Main"

const router = createBrowserRouter([
    {
        path: "/",
        element:<Main/>,
        children:[
            {
                path: "/",
                element: <Home/>,
            }
        ]
    }
])

export default router