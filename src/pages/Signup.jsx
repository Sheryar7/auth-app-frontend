import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import useAuthStore from "../store/authStore";
import toast from "react-hot-toast";
import LoadingSpinner from "../components/LoadingSpinner";

const Signup = () => {
    const { setLoading, loading } = useAuthStore();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "" 
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSignup = async () => {
        try {
            if (!form.name || !form.email || !form.password || !form.confirmPassword) {
                return toast.error("All fields are required");
            }

            if (form.password !== form.confirmPassword) {
                return toast.error("Passwords do not match");
            }

            setLoading(true);

            const res = await API.post("/auth/signup", {
                name: form.name,
                email: form.email,
                password: form.password
            });

            toast.success("OTP sent to your email 📩");

            navigate("/verify-email", { state: { email: form.email } });

        } catch (error) {
            toast.error(error.response?.data?.message || "Signup failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-900">

            {/* Card */}
            <div className="w-full max-w-md bg-gray-800 text-white rounded-2xl shadow-lg p-8">

                {/* Title */}
                <h2 className="text-3xl font-bold text-center mb-6">
                    Create An Account
                </h2>

                {/* Name */}
                <div className="mb-4">
                    <label className="block mb-1 text-sm">Name</label>
                    <input
                        name="name"
                        placeholder="Enter your name"
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Email */}
                <div className="mb-4">
                    <label className="block mb-1 text-sm">Email</label>
                    <input
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Password*/}
                <div className="mb-4">
                    <label className="block mb-1 text-sm">Password</label>
                    <input
                        type="password"
                        name="password"
                        placeholder="Enter your password"
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Confirm Password */}
                <div className="mb-6">
                    <label className="block mb-1 text-sm">Confirm Password</label>
                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm your password"
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Button */}
                <button
                    onClick={handleSignup}
                    disabled={loading}
                    className="w-full bg-blue-500 hover:bg-blue-600 py-2 rounded-lg font-semibold flex items-center justify-center"
                >
                    {loading ? <LoadingSpinner size="sm" text="" /> : "Signup"}
                </button>

                {/* Footer */}
                <p className="text-center text-sm text-gray-400 mt-4">
                    Already have an account?{" "}
                    <span
                        onClick={() => navigate("/login")}
                        className="text-blue-400 cursor-pointer hover:underline"
                    >
                        Login
                    </span>
                </p>

            </div>
        </div>
    );
};

export default Signup;