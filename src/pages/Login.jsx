import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import useAuthStore from "../store/authStore";
import LoadingSpinner from "../components/LoadingSpinner";

function Login() {
    const navigate = useNavigate();

    // Zustand store (NO Redux)
    const { setUser, setToken, setLoading, loading } = useAuthStore();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [showPassword, setShowPassword] = useState(false);

    const [errors, setErrors] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));
    };

    const validateForm = () => {
        let isValid = true;
        const newErrors = {};

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
            isValid = false;
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = "Invalid email format";
            isValid = false;
        }

        if (!formData.password) {
            newErrors.password = "Password is required";
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = async (e) => {
        console.log("EVENT:", e);
        e.preventDefault();

        console.log("LOGIN CLICKED");
        if (!validateForm()) return;

        try {
            setLoading(true);
            console.log("Form data:", formData);
            console.log("Sending request...");
            const res = await API.post("/auth/login", {
                email: formData.email,
                password: formData.password,
            });
            console.log("API RESPONSE:", res.data);
            console.log("Response status:", res.status);

            // Zustand store update (same as Auth App)
            setUser(res.data.user);
            setToken(res.data.token);

            console.log("Zustand updated");
            console.log("User:", res.data.user);
            console.log("Token:", res.data.token);


            console.log("Login component rendered");

            console.log("Navigating to dashboard...");
            navigate("/dashboard");
        } catch (error) {
            console.log("MESSAGE:", error.message);
            console.log("STATUS:", error.response?.status);
            console.log("DATA:", error.response?.data);
            console.log("FULL ERROR:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-900">

            {/* Card (Auth App UI) */}
            <div className="w-full max-w-md bg-gray-800 text-white rounded-2xl shadow-lg p-8">

                {/* Title */}
                <h2 className="text-3xl font-bold text-center mb-6">
                    Welcome Back
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Email */}
                    <div>
                        <label className="block mb-1 text-sm">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.email && (
                            <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block mb-1 text-sm">Password</label>

                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-2.5 text-gray-400"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>

                        {/* Forgot Password Link */}
                        <div className="flex justify-end mt-1">
                            <span
                                onClick={() => navigate("/forgot-password")}
                                className="text-sm text-blue-400 cursor-pointer hover:underline hover:text-blue-300 transition"
                            >
                                Forgot Password?
                            </span>
                        </div>

                        {errors.password && (
                            <p className="text-red-400 text-sm mt-1">{errors.password}</p>
                        )}
                    </div>

                    {/* Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-500 hover:bg-blue-600 py-2 rounded-lg font-semibold flex items-center justify-center"
                    >
                        {loading ? (
                            <LoadingSpinner size="sm" text="" />
                        ) : (
                            "Login"
                        )}
                    </button>
                </form>

                {/* Footer */}
                <p className="text-center text-sm text-gray-400 mt-4">
                    Don’t have an account?{" "}
                    <Link to="/signup" className="text-blue-400 hover:underline">
                        Sign up
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default Login;