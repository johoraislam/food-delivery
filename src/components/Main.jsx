import { Outlet } from "react-router"
import Navbar from "./Navbar"
import Footer from "./Footer"
import AppDownload from "./AppDownload"
import { useState } from "react"
import LogInPopUp from "./LogInPopUp"

const Main = () => {
  const [showLogin, setShowLogin] = useState(false);
  return (
    <>
    {showLogin && <LogInPopUp setShowLogin={setShowLogin} />}

    <div>
        <Navbar setShowLogin={setShowLogin} />
        <Outlet />
        <AppDownload />
        <Footer />
    </div>
    </>
  )
}

export default Main