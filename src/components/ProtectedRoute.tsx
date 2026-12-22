import { Navigate, Outlet } from "react-router";
import { useAuth } from "./contexts/AuthContext";

const ProtectedRoute = () => {
    const { isAuth, isLoading } = useAuth();
    
    if(isLoading) return <p>Loading...</p>
    return isAuth ? <Outlet /> : <Navigate to="/login" replace />
}
 
export default ProtectedRoute;
