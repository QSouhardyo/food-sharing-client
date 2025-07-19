import { useContext } from "react";
import { Navigate, useLocation } from "react-router";
import { AuthContext } from "../providers/AuthProvider";
import Loading from "../pages/Loading";

const PrivateRoute = ({ children }) => {
    const { user, loading, authToken } = useContext(AuthContext);
    const location = useLocation();

    if (loading) {
        return <Loading />;
    }

    if (user?.email && authToken) {
        return children;
    }

    return <Navigate state={location.pathname} to="/login" replace />;
};

export default PrivateRoute;