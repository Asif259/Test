import React, { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { User, ChevronDown, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import PhoneInput from "./ui/Phone-input";
import "./login-register.css";

import JoinClassBg from "../assets/JoinClassBg.png";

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

export default function JoinClass() {
  const [countryCode, setCountryCode] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [studentName, setStudentName] = useState("");
  const [studentGrade, setStudentGrade] = useState("1");
  const [timezone, setTimezone] = useState("UTC");
  const [message, setMessage] = useState("");
  // eslint-disable-next-line
  const [messageType, setMessageType] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState({
    studentName: false,
    phoneNumber: false,
    studentGrade: false,
    timezone: false,
  });
  // eslint-disable-next-line
  const [needsScroll, setNeedsScroll] = useState(false);

  const navigate = useNavigate();
  // eslint-disable-next-line
  const location = useLocation();

  useEffect(() => {
    // Mock default country
    setCountryCode("1");
  }, []);

  const handleFocus = (field) => {
    setIsFocused((prev) => ({ ...prev, [field]: true }));
  };

  const handleBlur = (field) => {
    setIsFocused((prev) => ({ ...prev, [field]: false }));
  };

  // Unified styling functions similar to Phone-input component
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
    setMessage("");

    // Validate phone number
    if (!phoneNumber || phoneNumber.trim() === '') {
      setMessage("Please enter your phone number");
      setMessageType("error");
      setIsLoading(false);
      return;
    }

    setTimeout(() => {
      setIsLoading(false);
      toast.success("Registration successful! (Demo Mode)");
      navigate('/');
    }, 1500)
  };

  const grades = Array.from({ length: 12 }, (_, i) => i + 1);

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
          <div
            className={`p-4 sm:p-6 md:p-8 flex items-center justify-center ${needsScroll ? "overflow-y-auto" : ""
              }`}
          >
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
                  className="inline-block px-3 py-1.5 rounded-full text-white font-semibold mb-4 shadow-sm"
                  style={{
                    backgroundColor: "#5AA0E6",
                    fontSize: "clamp(0.75rem, 2vw, 0.875rem)",
                  }}
                >
                  ✨ Free Trial Class
                </motion.span>

                <motion.h1
                  variants={itemVariants}
                  className="font-bold text-gray-900 mb-2 leading-tight"
                  style={{ fontSize: "clamp(1.25rem, 4vw, 1.875rem)" }}
                >
                  Book a Free Trial
                </motion.h1>
                <motion.p
                  variants={itemVariants}
                  className="text-gray-600 leading-relaxed"
                  style={{ fontSize: "clamp(0.875rem, 2.5vw, 1rem)" }}
                >
                  Sign up and get a day free trial to experience our premium
                  coding classes
                </motion.p>
              </motion.div>

              {/* Form */}
              <motion.form
                variants={containerVariants}
                onSubmit={handleSubmit}
                className="space-y-3 sm:space-y-4"
              >
                <AnimatePresence>
                  {message && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className={`p-4 rounded-xl border-l-4 ${messageType === "success"
                        ? "bg-green-50 border-green-500 text-green-700"
                        : "bg-red-50 border-red-500 text-red-700"
                        }`}
                    >
                      {message}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Full Name Input */}
                <motion.div variants={itemVariants} className="space-y-1">
                  <label
                    htmlFor="studentName"
                    className="block font-semibold text-gray-700 text-base"
                  >
                    Full name
                  </label>
                  <div
                    className={`relative group rounded-lg transition-all duration-300 ${getUnifiedGlowClasses(
                      "studentName"
                    )}`}
                  >
                    <input
                      type="text"
                      id="studentName"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      onFocus={() => handleFocus("studentName")}
                      onBlur={() => handleBlur("studentName")}
                      placeholder="e.g. Jane Doe"
                      required
                      className={`w-full px-3 h-14 py-2.5 rounded-lg placeholder-gray-400 text-base ${getInputClasses(
                        "studentName"
                      )}`}

                    />
                    <div className="absolute inset-y-0 right-3 flex items-center">
                      <User className="w-5 h-5 text-gray-400 group-hover:text-gray-500 transition-colors" />
                    </div>
                  </div>
                </motion.div>

                {/* Phone Input */}
                <motion.div variants={itemVariants} className="space-y-1">
                  <label
                    className="block font-semibold text-gray-700 text-base"
                  >
                    Phone Number
                  </label>
                  <div className="group">
                    <PhoneInput
                      value={
                        countryCode && phoneNumber
                          ? `${countryCode} ${phoneNumber}`.trim()
                          : ""
                      }
                      onChange={(val) => {
                        const fullValue = String(val || "").trim();
                        if (!fullValue || fullValue.trim() === '') {
                          return;
                        }

                        const parts = fullValue.split(/\s+/);
                        if (parts.length > 0) {
                          const newCountryCode = parts[0];
                          setCountryCode(newCountryCode);
                          const rest = parts.slice(1).join(" ").trim();
                          if (rest || parts.length > 1) {
                            setPhoneNumber(rest);
                          }
                        }
                      }}
                      onFocus={() => handleFocus("phoneNumber")}
                      onBlur={() => handleBlur("phoneNumber")}
                      placeholder="Enter phone number"
                    />
                  </div>
                </motion.div>

                {/* Grade and Timezone */}
                <motion.div
                  variants={itemVariants}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"
                >
                  {/* Grade Select */}
                  <div className="space-y-1">
                    <label
                      htmlFor="studentGrade"
                      className="block font-semibold text-gray-700 text-base"
                    >
                      Grade
                    </label>
                    <div
                      className={`relative group rounded-lg transition-all duration-300 ${getUnifiedGlowClasses(
                        "studentGrade"
                      )}`}
                    >
                      <select
                        id="studentGrade"
                        value={studentGrade}
                        onChange={(e) => setStudentGrade(e.target.value)}
                        onFocus={() => handleFocus("studentGrade")}
                        onBlur={() => handleBlur("studentGrade")}
                        required
                        className={`w-full px-3 py-2.5 rounded-lg appearance-none cursor-pointer ${getInputClasses(
                          "studentGrade"
                        )}`}
                      >
                        {grades.map((grade) => (
                          <option key={grade} value={grade}>
                            Grade {grade}
                          </option>
                        ))}
                      </select>
                      <div className="absolute inset-y-0 right-2 flex items-center pointer-events-none">
                        <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-gray-500 transition-colors" />
                      </div>
                    </div>
                  </div>

                  {/* Timezone Select */}
                  <div className="space-y-1">
                    <label
                      htmlFor="timezone"
                      className="block font-semibold text-gray-700"
                    >
                      Timezone
                    </label>
                    <div
                      className={`relative group rounded-lg transition-all duration-300 ${getUnifiedGlowClasses(
                        "timezone"
                      )}`}
                    >
                      <select
                        id="timezone"
                        value={timezone}
                        onChange={(e) => setTimezone(e.target.value)}
                        onFocus={() => handleFocus("timezone")}
                        onBlur={() => handleBlur("timezone")}
                        required
                        className={`w-full px-3 py-2.5 rounded-lg appearance-none cursor-pointer ${getInputClasses(
                          "timezone"
                        )}`}
                      >
                        <option value="UTC">UTC (Coordinated Universal Time)</option>
                        {/* Americas */}
                        <option value="America/New_York">America/New_York (EST/EDT)</option>
                        <option value="America/Chicago">America/Chicago (CST/CDT)</option>
                        <option value="America/Denver">America/Denver (MST/MDT)</option>
                        <option value="America/Los_Angeles">America/Los_Angeles (PST/PDT)</option>
                        <option value="America/Phoenix">America/Phoenix (MST)</option>
                        <option value="America/Anchorage">America/Anchorage (AKST/AKDT)</option>
                        <option value="America/Toronto">America/Toronto (EST/EDT)</option>
                        <option value="America/Vancouver">America/Vancouver (PST/PDT)</option>
                        <option value="America/Mexico_City">America/Mexico_City (CST/CDT)</option>
                        <option value="America/Sao_Paulo">America/Sao_Paulo (BRT/BRST)</option>
                        <option value="America/Argentina/Buenos_Aires">America/Argentina/Buenos_Aires (ART)</option>
                        <option value="America/Lima">America/Lima (PET)</option>
                        <option value="America/Bogota">America/Bogota (COT)</option>
                        <option value="America/Caracas">America/Caracas (VET)</option>
                        <option value="America/Santiago">America/Santiago (CLT/CLST)</option>
                        {/* Europe */}
                        <option value="Europe/London">Europe/London (GMT/BST)</option>
                        <option value="Europe/Paris">Europe/Paris (CET/CEST)</option>
                        <option value="Europe/Berlin">Europe/Berlin (CET/CEST)</option>
                      </select>
                      <div className="absolute inset-y-0 right-2 flex items-center pointer-events-none">
                        <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-gray-500 transition-colors" />
                      </div>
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
                  className="w-full py-3 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden mt-6 group text-lg"
                  style={{ backgroundColor: "#5AA0E6" }}
                >
                  <span
                    className={`relative z-10 flex items-center justify-center gap-2 ${isLoading ? "opacity-0" : "opacity-100"
                      }`}
                  >
                    <span>Start Free Trial</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  {isLoading && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    </div>
                  )}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ backgroundColor: "#5ABEFA" }}
                  ></div>
                </motion.button>

                {/* Terms */}
                <motion.p
                  variants={itemVariants}
                  className="text-center text-xs text-gray-500 mt-4"
                >
                  By joining, you agree to our{" "}
                  <Link to="/terms" className="text-blue-500 hover:underline">
                    Terms
                  </Link>{" "}
                  and{" "}
                  <Link to="/privacy" className="text-blue-500 hover:underline">
                    Privacy Policy
                  </Link>
                </motion.p>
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
                  Welcome to Codinzy!
                </h2>
                <p className="text-blue-100 text-xs lg:text-sm leading-relaxed">
                  Join thousands of students learning to code the fun way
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