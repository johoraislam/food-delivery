import { createBrowserRouter } from "react-router"
import Home from "./pages/Home/Home"
import Main from "./components/Main"
import Curt from "./pages/Curt/Curt"
import OrderPlace from "./pages/OrderPlaces/OrderPlace"

const router = createBrowserRouter([
    {
        path: "/",
        element:<Main/>,
        children:[
            {
                path: "/",
                element: <Home/>,
            },
            {
                path: "/cart",
                element:<Curt/>
            },
            {
                path:"/order",
                element:<OrderPlace/>
            }
        ]
    }
])

export default router