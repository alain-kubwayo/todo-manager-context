import Footer from "./Footer"
import Navbar from "./Navbar"
import Page from "./Page"
import Sidebar from "./Sidebar"

const Layout = () => {
  return (
    <div className="w-2/3 mx-auto flex flex-col gap-10">
      <Navbar />
      <div className="flex gap-20">
        <Sidebar />
        <Page />
      </div>
      <Footer />
    </div>
  )
}

export default Layout
