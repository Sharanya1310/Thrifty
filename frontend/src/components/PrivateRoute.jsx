import { useSelector, useDispatch } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import { logout } from "../redux/features/authSlice";

function PrivateRoute() {
  const { userInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  if (userInfo) {
    const expiry = localStorage.getItem("expirationTime");
    if (expiry && new Date().getTime() > Number(expiry)) {
      dispatch(logout());
      return <Navigate to="/login" replace />;
    }
    return <Outlet />;
  }

  return <Navigate to="/login" replace />;
}

export default PrivateRoute;
