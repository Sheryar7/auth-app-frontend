import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../store/authStore";
import logo from "/Auth-App.png"; 

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-red-950 text-white shadow-md">
      
      {/* 🔥 Logo + Name */}
      <div className="flex items-center gap-3">
        <img src={logo} alt="logo" className="w-10 h-10 object-contain" />
        <h1 className="text-2xl font-bold tracking-wide">AuthApp</h1>
      </div>

      {/* 🔥 Right Side */}
      <div className="flex gap-4 items-center">
        {user ? (
          <>
            <span className="text-sm md:text-base">
              Hi, <span className="font-semibold">{user.name}</span>
            </span>

            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 transition px-4 py-2 rounded-lg font-medium"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            {/* Login Button */}
            <Link to="/login">
              <button className="border border-white px-4 py-2 rounded-lg hover:bg-white hover:text-red-950 transition">
                Login
              </button>
            </Link>

            {/* Signup Button */}
            <Link to="/signup">
              <button className="bg-white text-red-950 px-4 py-2 rounded-lg font-semibold hover:bg-gray-400 transition">
                Signup
              </button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;