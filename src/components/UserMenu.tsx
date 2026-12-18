import { useAuth } from "./contexts/AuthContext";

const UserMenu = () => {
    const { user, logout } = useAuth()

    console.log(user);
  return (
    <div>
        <span>{ user ? user.name : "Guest" }</span> <button onClick={logout} className="bg-blue-800 p-2 text-white rounded-md">Log out</button>
    </div>
  )
}

export default UserMenu
