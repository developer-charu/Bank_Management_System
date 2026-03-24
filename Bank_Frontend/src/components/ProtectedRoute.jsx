import { Navigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

const ProtectedRoute = ({children,role}) => {
  
    const { user, loading, isAuthenticated } = useAuthContext()

    if (loading) return <p>Loading...</p>;

    if (!isAuthenticated) return <Navigate to="/signin" replace />;
    if (role && user?.role !== role) return <Navigate to="/" replace />;  

    return children;
};

export default ProtectedRoute;
