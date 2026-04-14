import { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";
import LoadingSpinner from "../components/LoadingSpinner";
import { Eye, EyeOff } from "lucide-react";

const ResetPassword = () => {
    const [otp, setOtp] = useState(new Array(6).fill(""));
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const [timer, setTimer] = useState(60);
    const [shake, setShake] = useState(false);

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const inputsRef = useRef([]);

    const location = useLocation();
    const navigate = useNavigate();
    const email = location.state?.email;

    // ANIMATED TIMER (smooth UX)
    useEffect(() => {
        if (timer <= 0) return;

        const interval = setInterval(() => {
            setTimer((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [timer]);

    // OTP HANDLING
    const handleChange = (value, index) => {
        if (!/^[0-9]?$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (value && index < 5) {
            inputsRef.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputsRef.current[index - 1]?.focus();
        }
    };

    // AUTO PASTE SUPPORT
    const handlePaste = (e) => {
        e.preventDefault();

        const pastedData = e.clipboardData
            .getData("text")
            .replace(/\D/g, "")
            .slice(0, 6);

        if (!pastedData) return;

        const newOtp = new Array(6).fill("");

        pastedData.split("").forEach((digit, idx) => {
            newOtp[idx] = digit;
        });

        setOtp(newOtp);

        const lastIndex = Math.min(pastedData.length, 6) - 1;
        if (lastIndex >= 0) {
            inputsRef.current[lastIndex]?.focus();
        }

        if (pastedData.length === 6) {
            setTimeout(() => handleReset(pastedData), 200);
        }
    };

    // SHAKE TRIGGER
    const triggerShake = () => {
        setShake(true);
        setTimeout(() => setShake(false), 500);
    };

    // RESET PASSWORD
    const handleReset = async (overrideOtp = null) => {
        const finalOtp = overrideOtp || otp.join("");

        if (!finalOtp || finalOtp.length < 6) {
            triggerShake();
            return toast.error("Enter valid OTP");
        }

        if (!password || !confirmPassword) {
            triggerShake();
            return toast.error("All fields are required");
        }

        if (password !== confirmPassword) {
            triggerShake();
            return toast.error("Passwords do not match");
        }

        try {
            setLoading(true);

            await API.post("/auth/reset-password", {
                email,
                otp: finalOtp,
                newPassword: password,
            });

            toast.success("Password reset successful 🎉");
            navigate("/login");
        } catch (err) {
            triggerShake(); // shake on wrong OTP or backend error
            toast.error(err.response?.data?.message || "Error");
        } finally {
            setLoading(false);
        }
    };

    // RESEND OTP
    const handleResend = async () => {
        try {
            await API.post("/auth/forgot-password", { email });
            toast.success("OTP resent 📩");
            setTimer(60);
        } catch {
            toast.error("Failed to resend OTP");
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-900">

            {/* SHAKE WRAPPER (ONLY VISUAL EFFECT) */}
            <div className={`w-full max-w-md bg-gray-800 text-white rounded-2xl shadow-lg p-8 ${shake ? "animate-shake" : ""}`}>

                <h2 className="text-3xl font-bold text-center mb-4">
                    Reset Password
                </h2>

                <p className="text-gray-400 text-sm text-center mb-6">
                    Enter OTP sent to {email}
                </p>

                {/* TIMER (animated feel via color change) */}
                <p className={`text-center mb-4 text-sm ${timer <= 10 ? "text-red-400" : "text-gray-400"}`}>
                    OTP expires in {timer}s
                </p>

                {/* OTP BOXES */}
                <div
                    className="flex justify-center gap-2 mb-6"
                    onPaste={handlePaste}
                >
                    {otp.map((digit, index) => (
                        <input
                            key={index}
                            type="text"
                            maxLength="1"
                            value={digit}
                            ref={(el) => (inputsRef.current[index] = el)}
                            onChange={(e) => handleChange(e.target.value, index)}
                            onKeyDown={(e) => handleKeyDown(e, index)}
                            className="w-10 h-10 text-center text-lg rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    ))}
                </div>

                {/* NEW PASSWORD */}
                <div className="mb-4">
                    <label className="block mb-1 text-sm">New Password</label>

                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 pr-10 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        <div
                            className="absolute right-3 top-2.5 cursor-pointer text-gray-300"
                            onClick={() => setShowPassword((prev) => !prev)}
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </div>
                    </div>
                </div>

                {/* CONFIRM PASSWORD */}
                <div className="mb-4">
                    <label className="block mb-1 text-sm">Confirm Password</label>

                    <div className="relative">
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full px-4 py-2 pr-10 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        <div
                            className="absolute right-3 top-2.5 cursor-pointer text-gray-300"
                            onClick={() => setShowConfirmPassword((prev) => !prev)}
                        >
                            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </div>
                    </div>
                </div>

                {/* BUTTON */}
                <button
                    onClick={() => handleReset()}
                    disabled={loading}
                    className="w-full bg-blue-500 hover:bg-blue-600 py-2 rounded-lg font-semibold flex items-center justify-center"
                >
                    {loading ? <LoadingSpinner size="sm" text="" /> : "Reset Password"}
                </button>

                {/* RESEND */}
                <p className="text-center text-sm mt-4">
                    {timer > 0 ? (
                        <span className="text-gray-400">
                            Resend OTP in {timer}s
                        </span>
                    ) : (
                        <span
                            onClick={handleResend}
                            className="text-blue-400 cursor-pointer hover:underline"
                        >
                            Resend OTP
                        </span>
                    )}
                </p>

            </div>
        </div>
    );
};

export default ResetPassword;