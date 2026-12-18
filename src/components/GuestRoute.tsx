import { Navigate, Outlet } from "react-router";
import { useAuth } from "./contexts/AuthContext";

const GuestRoute = () => {
    const { isAuth, isLoading } = useAuth();
    if(isLoading) return <p>Loading...</p>;
    return isAuth ? <Navigate to="/" replace /> : <Outlet />;
}
 
export default GuestRoute;
