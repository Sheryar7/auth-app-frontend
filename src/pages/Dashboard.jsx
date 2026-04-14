import useAuthStore from "../store/authStore";

const Dashboard = () => {
  const user = useAuthStore((state) => state.user);

  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">

      {/* Card */}
      <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-lg p-8">

        {/* Title */}
        <h1 className="text-3xl font-bold text-center mb-6">
          Dashboard 
        </h1>

        {/* User Info */}
        <div className="space-y-4">

          <div className="bg-gray-700 p-3 rounded-lg">
            <p className="text-sm text-gray-300">Name</p>
            <p className="text-lg font-semibold">
              {user?.name || "Not available"}
            </p>
          </div>

          <div className="bg-gray-700 p-3 rounded-lg">
            <p className="text-sm text-gray-300">Email</p>
            <p className="text-lg font-semibold">
              {user?.email || "Not available"}
            </p>
          </div>

        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 mt-6">
          Welcome to your dashboard
        </p>

      </div>
    </div>
  );
};

export default Dashboard;