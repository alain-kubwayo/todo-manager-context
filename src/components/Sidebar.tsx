import { Link } from "react-router"

const Sidebar = () => {
  return (
    <aside className="w-40">
        <p><strong>Dashboard</strong></p>
        <Link className="block" to="/tasks">My tasks</Link>
        <Link className="block" to="/projects">Projects</Link>
        <Link className="block" to="/projects">Settings</Link>
    </aside>
  )
}

export default Sidebar
