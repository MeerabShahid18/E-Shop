import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import Loader from "./components/Layout/Loader";

const SellerProtectedRoute = ({ children }) => {
  const { isLoading, isSeller } = useSelector((state) => state.seller);

  // While loading, show the loader
  if (isLoading) {
    return <Loader />;
  }

  // After loading, if not a seller, redirect to shop-login
  if (!isSeller) {
    return <Navigate to="/shop-login" replace />;
  }

  // If loaded and is a seller, show the protected content
  return children;
};

export default SellerProtectedRoute;