import UserMenu from "./UserMenu"

const Navbar = () => {
  return (
    <div>
        <nav className="flex gap-4 items-center">
        <strong>Todo Manager</strong>
        <div className="ml-auto">
            <UserMenu />
        </div>
    </nav>
    </div>
  )
}

export default Navbar