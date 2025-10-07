import { Outlet } from "react-router"
import Navbar from "./Navbar"
import Footer from "./Footer"
import AppDownload from "./AppDownload"

const Main = () => {
  return (
    <div>
        <Navbar />
        <Outlet />
        <AppDownload />
        <Footer />
    </div>
  )
}

export default Main