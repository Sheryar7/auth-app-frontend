import { Navigate } from "react-router-dom";
import useAuthStore from "../store/authStore";

const ProtectedRoute = ({ children }) => {
  const { token, user } = useAuthStore();

  // STEP 1: WAIT FOR HYDRATION
  const isHydrated = useAuthStore.persist?.hasHydrated?.();

  if (!isHydrated) {
    return (
      <div className="h-screen flex items-center justify-center text-white bg-gray-900">
        Loading...
      </div>
    );
  }

  // STEP 2: AFTER HYDRATION → CHECK AUTH
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;