import { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";
import useAuthStore from "../store/authStore";
import toast from "react-hot-toast";
import LoadingSpinner from "../components/LoadingSpinner";

const VerifyEmail = () => {
    const [otp, setOtp] = useState(new Array(6).fill(""));
    const [timer, setTimer] = useState(60);
    const [loading, setLoading] = useState(false);
    const [shake, setShake] = useState(false); 

    const inputsRef = useRef([]);

    const location = useLocation();
    const navigate = useNavigate();
    const { setUser, setToken } = useAuthStore();

    const email = location.state?.email;

    // TIMER (same UX style)
    useEffect(() => {
        if (timer <= 0) return;

        const interval = setInterval(() => {
            setTimer((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [timer]);

    // SHAKE EFFECT
    const triggerShake = () => {
        setShake(true);
        setTimeout(() => setShake(false), 500);
    };

    // OTP INPUT HANDLING
    const handleChange = (value, index) => {
        if (!/^[0-9]?$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (value && index < 5) {
            inputsRef.current[index + 1]?.focus();
        }

        // AUTO SUBMIT
        const filled = newOtp.join("");
        if (filled.length === 6 && !filled.includes("")) {
            setTimeout(() => handleVerify(filled), 200);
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
            setTimeout(() => handleVerify(pastedData), 200);
        }
    };

    // VERIFY OTP
    const handleVerify = async (overrideOtp = null) => {
        const finalOtp = overrideOtp || otp.join("");

        if (!finalOtp || finalOtp.length < 6) {
            triggerShake();
            return toast.error("Enter valid OTP");
        }

        try {
            setLoading(true);

            const res = await API.post("/auth/verify-otp", {
                email,
                otp: finalOtp,
            });

            toast.success("Email verified 🎉");

            setUser(res.data.user);
            setToken(res.data.token);

            navigate("/dashboard");
        } catch (error) {
            triggerShake();
            toast.error(error.response?.data?.message || "Invalid OTP");
        } finally {
            setLoading(false);
        }
    };

    // RESEND OTP
    const handleResend = async () => {
        try {
            await API.post("/auth/resend-otp", { email });
            toast.success("OTP resent 📩");
            setTimer(60);
        } catch {
            toast.error("Failed to resend OTP");
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-900">

            {/* SAME SHAKE WRAPPER STYLE */}
            <div className={`bg-white p-6 rounded shadow-md text-center w-full max-w-md ${shake ? "animate-shake" : ""}`}>

                <h2 className="text-xl font-bold mb-2">Verify Email</h2>

                <p className="text-sm mb-4">Enter OTP sent to {email}</p>

                {/* TIMER (same style upgrade as reset) */}
                <p className={`text-sm mb-3 ${timer <= 10 ? "text-red-500" : "text-gray-500"}`}>
                    OTP expires in {timer}s
                </p>

                {/* OTP BOXES */}
                <div
                    className="flex gap-2 justify-center mb-4"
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
                            className="w-10 h-10 text-center border text-lg rounded"
                        />
                    ))}
                </div>

                <button
                    onClick={() => handleVerify()}
                    disabled={loading}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded"
                >
                    {loading ? <LoadingSpinner size="sm" text="" /> : "Verify"}
                </button>

                {/* RESEND */}
                <p className="text-sm mt-3">
                    {timer > 0 ? (
                        <span>Resend OTP in {timer}s</span>
                    ) : (
                        <button onClick={handleResend} className="text-blue-500">
                            Resend OTP
                        </button>
                    )}
                </p>

            </div>
        </div>
    );
};

export default VerifyEmail;