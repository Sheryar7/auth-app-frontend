import { useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSendOTP = async () => {
    if (!email) {
      return toast.error("Email is required");
    }

    try {
      setLoading(true);

      await API.post("/auth/forgot-password", { email });

      toast.success("OTP sent to your email 📩");

      navigate("/reset-password", { state: { email } });
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">

      {/* Card */}
      <div className="w-full max-w-md bg-gray-800 text-white rounded-2xl shadow-lg p-8">

        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-4">
          Forgot Password
        </h2>

        <p className="text-center text-gray-400 text-sm mb-6">
          Enter your email to receive an OTP
        </p>

        {/* Email Input */}
        <div className="mb-6">
          <label className="block mb-1 text-sm">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Button */}
        <button
          onClick={handleSendOTP}
          disabled={loading}
          className="w-full bg-blue-500 hover:bg-blue-600 py-2 rounded-lg font-semibold flex items-center justify-center"
        >
          {loading ? <LoadingSpinner size="sm" text="" /> : "Send OTP"}
        </button>

        {/* Back to login */}
        <p className="text-center text-sm text-gray-400 mt-4">
          Remember your password?{" "}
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

export default ForgotPassword;