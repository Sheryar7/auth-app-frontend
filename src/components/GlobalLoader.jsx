import useAuthStore from "../store/authStore";
import LoadingSpinner from "./LoadingSpinner";

const GlobalLoader = () => {
  const loading = useAuthStore((state) => state.loading);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black/60 flex items-center justify-center backdrop-blur-sm">
      <LoadingSpinner size="lg" text="Please wait..." />
    </div>
  );
};

export default GlobalLoader;