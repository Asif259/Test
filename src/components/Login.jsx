import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import PhoneInput from "./ui/Phone-input";
import JoinClassBg from "../assets/JoinClassBg.png";
import "./login-register.css";

// Animation variants
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            duration: 0.6,
            staggerChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: "easeOut",
        },
    },
};

const slideInLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.6,
            ease: "easeOut",
        },
    },
};

const slideInRight = {
    hidden: { opacity: 0, x: 50 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.6,
            ease: "easeOut",
        },
    },
};

const scaleUp = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.5,
            ease: "easeOut",
        },
    },
};

const fadeIn = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            duration: 0.8,
            ease: "easeOut",
        },
    },
};

function Login() {
    const [countryCode, setCountryCode] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isFocused, setIsFocused] = useState({
        phoneNumber: false,
        password: false,
    });
    const [showPassword, setShowPassword] = useState(false);
    // eslint-disable-next-line
    const [needsScroll, setNeedsScroll] = useState(false);

    const navigate = useNavigate();

    // Mock IP detection
    useEffect(() => {
        // Simulate setting default country code
        setCountryCode("1");
    }, []);

    const handleFocus = (field) => {
        setIsFocused((prev) => ({ ...prev, [field]: true }));
    };

    const handleBlur = (field) => {
        setIsFocused((prev) => ({ ...prev, [field]: false }));
    };

    // Unified styling functions
    const getUnifiedBorderClasses = (field) => {
        const fieldFocused = isFocused[field];
        return fieldFocused ? "border-primary" : "border-gray-200";
    };

    const getUnifiedGlowClasses = (field) => {
        const fieldFocused = isFocused[field];
        return fieldFocused ? "ring-2 ring-primary/50 ring-offset-0" : "";
    };

    const getInputClasses = (field) => {
        const baseClasses =
            "bg-white border-2 text-gray-900 transition-all duration-300 group-hover:border-gray-300";
        const focusClasses = "focus:bg-white focus:ring-0 focus:outline-none";
        return `${baseClasses} ${getUnifiedBorderClasses(field)} ${focusClasses}`;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        // Mock login delay
        setTimeout(() => {
            setIsLoading(false);
            toast.success("Login successful! (Demo Mode)");
            // Redirect to home or another page
            navigate("/");
        }, 1500);
    };

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            className={`join-class-container flex items-center justify-center gradient-background font-nunito ${needsScroll ? "scroll-enabled" : ""
                }`}
        >
            <motion.div
                variants={scaleUp}
                className="w-full max-w-8xl mx-auto px-4 sm:px-6 lg:px-8"
            >
                <div
                    className={`bg-white rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 w-full max-w-4xl mx-auto ${needsScroll ? "max-h-[90vh]" : ""
                        }`}
                >
                    {/* Left Column - Form */}
                    <div className="p-4 sm:p-6 md:p-8 flex items-center justify-center h-full overflow-y-auto">
                        <motion.div
                            variants={slideInLeft}
                            className="w-full max-w-sm sm:max-w-md"
                        >
                            {/* Header */}
                            <motion.div
                                variants={containerVariants}
                                className="mb-4 sm:mb-6 text-center lg:text-left"
                            >
                                <motion.span
                                    variants={itemVariants}
                                    className="inline-block px-3 py-1.5 rounded-full text-white text-xs font-semibold mb-4 shadow-sm"
                                    style={{ backgroundColor: "#5AA0E6" }}
                                >
                                    🔐 Welcome Back
                                </motion.span>

                                <motion.h1
                                    variants={itemVariants}
                                    className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2 leading-tight"
                                >
                                    Sign In to Your Account
                                </motion.h1>
                                <motion.p
                                    variants={itemVariants}
                                    className="text-sm sm:text-base text-gray-600 leading-relaxed"
                                >
                                    Access your dashboard and continue your coding journey
                                </motion.p>
                            </motion.div>

                            {/* Form */}
                            <motion.form
                                variants={containerVariants}
                                onSubmit={handleSubmit}
                                className="space-y-3 sm:space-y-4"
                            >
                                {/* Phone Input */}
                                <motion.div variants={itemVariants} className="space-y-1">
                                    <label className="block text-base font-semibold text-gray-700">
                                        Phone Number
                                    </label>
                                    <div className="group">
                                        <PhoneInput
                                            value={`${countryCode} ${phoneNumber}`.trim()}
                                            onChange={(val) => {
                                                const parts = String(val || "")
                                                    .trim()
                                                    .split(/\s+/);
                                                if (parts.length > 0) setCountryCode(parts[0]);
                                                const rest = parts.slice(1).join("");
                                                setPhoneNumber(rest);
                                            }}
                                            onFocus={() => handleFocus("phoneNumber")}
                                            onBlur={() => handleBlur("phoneNumber")}
                                            placeholder="Enter phone number"
                                        />
                                    </div>
                                </motion.div>

                                {/* Password Input */}
                                <motion.div variants={itemVariants} className="space-y-1">
                                    <label
                                        htmlFor="password"
                                        className="block text-base font-semibold text-gray-700"
                                    >
                                        Password
                                    </label>
                                    <div
                                        className={`relative group rounded-lg transition-all duration-300 ${getUnifiedGlowClasses(
                                            "password"
                                        )}`}
                                    >
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            id="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            onFocus={() => handleFocus("password")}
                                            onBlur={() => handleBlur("password")}
                                            placeholder="Enter your password"
                                            required
                                            className={`w-full h-14 px-3 py-2.5 pr-20 rounded-lg placeholder-gray-400 text-base ${getInputClasses(
                                                "password"
                                            )}`}
                                        />
                                        <div className="absolute inset-y-0 right-3 flex items-center space-x-2">
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                                                aria-label={
                                                    showPassword ? "Hide password" : "Show password"
                                                }
                                            >
                                                {showPassword ? (
                                                    <EyeOff className="w-4 h-4" />
                                                ) : (
                                                    <Eye className="w-4 h-4" />
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Submit Button */}
                                <motion.button
                                    variants={itemVariants}
                                    type="submit"
                                    disabled={isLoading}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-full py-3 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden mt-4 group text-sm"
                                    style={{ backgroundColor: "#5AA0E6" }}
                                >
                                    <span
                                        className={`relative z-10 flex items-center justify-center gap-2 ${isLoading ? "opacity-0" : "opacity-100"
                                            }`}
                                    >
                                        <span>Sign In</span>
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </span>
                                    {isLoading && (
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        </div>
                                    )}
                                    <div
                                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                        style={{ backgroundColor: "#5ABEFA" }}
                                    ></div>
                                </motion.button>

                                {/* Footer Links */}
                                <motion.div
                                    variants={itemVariants}
                                    className="flex flex-col sm:flex-row justify-between items-center pt-4 border-t border-gray-200 space-y-2 sm:space-y-0 text-xs"
                                >
                                    <span className="text-gray-600">
                                        Don't have an account?{" "}
                                        <Link
                                            to="/register"
                                            className="font-semibold transition-colors"
                                            style={{ color: "#5AA0E6" }}
                                            onMouseEnter={(e) => (e.target.style.color = "#5ABEFA")}
                                            onMouseLeave={(e) => (e.target.style.color = "#5AA0E6")}
                                        >
                                            Sign up
                                        </Link>
                                    </span>
                                    <Link
                                        to="#"
                                        className="text-gray-500 hover:text-gray-700 transition-colors"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            toast.success("Forgot password disabled in demo");
                                        }}
                                    >
                                        Forgot Password?
                                    </Link>
                                </motion.div>
                            </motion.form>
                        </motion.div>
                    </div>

                    {/* Right Column - Background Image with Content */}
                    <motion.div
                        variants={slideInRight}
                        className="relative hidden md:flex items-center justify-center p-6 lg:p-8 h-full overflow-y-auto"
                        style={{
                            backgroundImage: `url(${JoinClassBg})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundRepeat: "no-repeat",
                        }}
                    >
                        {/* Overlay for better readability */}
                        <div
                            className="absolute inset-0 opacity-85"
                            style={{
                                background: "linear-gradient(135deg, #5AA0E6, #5ABEFA)",
                            }}
                        ></div>

                        {/* Content Container */}
                        <motion.div
                            variants={containerVariants}
                            className="relative z-10 text-white max-w-sm w-full"
                        >
                            {/* Header */}
                            <motion.div variants={fadeIn} className="text-center mb-6">
                                <h2 className="text-xl lg:text-2xl font-bold mb-2 leading-tight">
                                    Welcome back to your learning journey!
                                </h2>
                                <p className="text-blue-100 text-xs lg:text-sm leading-relaxed">
                                    Continue where you left off and unlock new coding skills
                                </p>
                            </motion.div>

                            {/* Quick Stats */}
                            <motion.div
                                variants={containerVariants}
                                className="grid grid-cols-3 gap-3 text-center mb-6"
                            >
                                <motion.div
                                    variants={itemVariants}
                                    whileHover={{ scale: 1.05 }}
                                    className="bg-white/15 backdrop-blur-sm rounded-lg p-3 border border-white/25 hover:bg-white/20 transition-colors cursor-pointer"
                                >
                                    <div className="text-lg font-bold text-white">500+</div>
                                    <div className="text-xs text-blue-100">Students</div>
                                </motion.div>
                                <motion.div
                                    variants={itemVariants}
                                    whileHover={{ scale: 1.05 }}
                                    className="bg-white/15 backdrop-blur-sm rounded-lg p-3 border border-white/25 hover:bg-white/20 transition-colors cursor-pointer"
                                >
                                    <div className="text-lg font-bold text-white">98%</div>
                                    <div className="text-xs text-blue-100">Success Rate</div>
                                </motion.div>
                                <motion.div
                                    variants={itemVariants}
                                    whileHover={{ scale: 1.05 }}
                                    className="bg-white/15 backdrop-blur-sm rounded-lg p-3 border border-white/25 hover:bg-white/20 transition-colors cursor-pointer"
                                >
                                    <div className="text-lg font-bold text-white">4.9</div>
                                    <div className="text-xs text-blue-100">Rating</div>
                                </motion.div>
                            </motion.div>

                            {/* Features */}
                            <motion.div
                                variants={containerVariants}
                                className="grid grid-cols-2 gap-2"
                            >
                                {[
                                    "Access your personalized dashboard",
                                    "Continue your coding projects",
                                    "Join live interactive sessions",
                                    "Track your learning progress",
                                    "Get expert support 24/7",
                                ].map((feature, index) => (
                                    <motion.div
                                        key={feature}
                                        variants={itemVariants}
                                        whileHover={{ scale: 1.05 }}
                                        className="bg-white/15 backdrop-blur-sm rounded-lg p-3 border border-white/25 hover:bg-white/20 transition-colors cursor-pointer text-center"
                                    >
                                        <span className="text-white text-xs font-medium leading-tight block">
                                            {feature}
                                        </span>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default Login;