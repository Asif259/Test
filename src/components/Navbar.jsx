import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import "./Navbar.css";
import ResponsiveWebPImage from "./ui/ResponsiveWebPImage";
import logoIcon from "../assets/appicon.png";
import logo48w from "../assets/responsive/appicon/48w.webp";
import logo64w from "../assets/responsive/appicon/64w.webp";
import logo96w from "../assets/responsive/appicon/96w.webp";
import {
  Menu,
  X,
  Home,
  BookOpen,
  Calendar,
  HelpCircle,
  Newspaper,
  User,
  Zap,
} from "lucide-react";

// Responsive logo sizes for srcset
const logoIconSrcset = [
  { src: logo48w, width: 48 },
  { src: logo64w, width: 64 },
  { src: logo96w, width: 96 },
];

function Navbar({ isTransparent = false }) {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll for transparent navbar mode
  useEffect(() => {
    if (!isTransparent) return;

    const handleScroll = () => {
      // Switch to solid navbar after scrolling past 100px
      const scrollThreshold = 100;
      setIsScrolled(window.scrollY > scrollThreshold);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Check initial scroll position

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isTransparent]);

  // Close mobile menu when clicking on overlay or link
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu when route changes
  useEffect(() => {
    closeMobileMenu();
  }, [location.pathname]);

  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/courses", label: "Courses", icon: BookOpen },
    { path: "/coding-camps", label: "Camps", icon: Calendar },
    { path: "/ai-coding-quizzes", label: "Quiz", icon: HelpCircle },
    { path: "/blog", label: "Blog", icon: Newspaper },
  ];

  const getNavLinkClass = ({ isActive }) => {
    if (isActive) {
      return "px-3 py-2 bg-primary text-white rounded-md font-semibold transition-colors duration-200 text-sm md:text-base";
    }
    return "px-3 py-2 text-gray-700 hover:text-[#5AADE6] font-medium transition-colors duration-200 text-sm md:text-base";
  };

  const mobileNavLinkClass = ({ isActive }) =>
    isActive
      ? "flex items-center space-x-3 px-4 py-3 bg-blue-50 text-primary border-r-2 border-primary font-semibold transition-colors duration-200"
      : "flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-primary font-medium transition-colors duration-200";

  const handleDemoAction = (action) => {
    toast.success(`${action} is disabled for this demo.`);
    closeMobileMenu();
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 w-full font-nunito transition-all duration-500 ${isTransparent && !isScrolled
        ? "bg-transparent"
        : "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100"
        }`}>
        <div className="w-full px-4 sm:px-6 py-1">
          <div className="flex justify-between items-center h-16">
            {/* Left Side - Logo & Navigation */}
            <div className="flex items-center space-x-8">
              {/* Logo */}
              <div className="flex-shrink-0 flex items-center">
                <Link
                  to="/"
                  className="flex items-center font-semibold text-gray-900 cursor-pointer"
                  onClick={closeMobileMenu}
                >
                  <ResponsiveWebPImage
                    webpSrc={logoIconSrcset}
                    fallbackSrc={logoIcon}
                    alt="Logo"
                    className="w-12 h-12 mr-2"
                    sizes="48px"
                    width="48"
                    height="48"
                    loading="eager"
                    fetchPriority="high"
                  />
                  <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold leading-tight tracking-tight">
                    Codinzy
                  </span>
                </Link>
              </div>

              {/* Desktop Navigation moved next to Logo */}
              <div className="hidden lg:flex items-center space-x-1">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={(props) => `${getNavLinkClass(props)} cursor-pointer`}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>

            {/* Desktop Right Side Buttons - Pushed to right by justify-between on parent */}
            <div className="hidden lg:flex items-center space-x-4">
              <button
                onClick={() => handleDemoAction("Login")}
                className="text-gray-700 hover:text-primary font-semibold transition-colors duration-200 cursor-pointer"
              >
                Login
              </button>
              <button
                onClick={() => handleDemoAction("Free Lesson Registration")}
                className="px-5 py-2 text-primary border border-primary rounded-md font-semibold hover:bg-primary hover:text-white hover:border-primary-dark transition-all duration-300 flex items-center gap-2 cursor-pointer"
              >
                Free Lesson
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center">
              <button
                onClick={handleMobileMenuToggle}
                className="p-2 rounded-md text-gray-700 hover:text-primary hover:bg-gray-100 focus:outline-none"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={closeMobileMenu}></div>
          <div className="fixed inset-y-0 right-0 w-64 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out">
            <div className="flex flex-col h-full pt-20 pb-6 px-4 overflow-y-auto">
              <div className="space-y-2 mb-8">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={mobileNavLinkClass}
                    onClick={closeMobileMenu}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </div>

              <div className="mt-auto space-y-4 pt-6 border-t border-gray-100">
                <button
                  onClick={() => handleDemoAction("Login")}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-3 border-2 border-gray-200 rounded-xl text-gray-700 font-semibold hover:border-primary hover:text-primary transition-colors duration-200"
                >
                  <User className="w-5 h-5" />
                  <span>Login</span>
                </button>
                <button
                  onClick={() => handleDemoAction("Free Lesson Registration")}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-3 text-white font-semibold hover:bg-primary-dark transition-colors duration-200"
                >
                  <Zap className="w-5 h-5" />
                  <span>Free Lesson</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
