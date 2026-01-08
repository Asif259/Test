"use client";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Star, Users, GraduationCap, Trophy, BookOpen, Clock, Calendar, Palette, Sparkles, MessageCircle,
  ChevronLeft, ChevronRight, CheckCircle, X, Globe, SquareCode, Smartphone, GamepadIcon, BarChart,
  Code, Brain, Rocket, Award, Download, Share2, ShieldCheck, Zap, Code2, ArrowRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Lenis from "lenis";
import PhoneInput from "./ui/Phone-input";
import WebPImage from "./ui/WebPImage";
import heroImage from "../assets/hero-kid-coding.png";
import hero320w from "../assets/responsive/hero-kid4/320w.webp";
import hero480w from "../assets/responsive/hero-kid4/480w.webp";
import hero640w from "../assets/responsive/hero-kid4/640w.webp";
import hero655w from "../assets/responsive/hero-kid4/655w.webp";
import hero768w from "../assets/responsive/hero-kid4/768w.webp";
import hero1024w from "../assets/responsive/hero-kid4/1024w.webp";
import "./Homepage.css";
import CtaSection from "./sections/CtaSection";
import Footer from "./sections/Footer";
import toast from "react-hot-toast";

/* Assets - Sections */
import teachersImageWebP from "../assets/webp/teachers.webp";
import teachersImage from "../assets/teachers.png";
import studentsCertificateWebP from "../assets/webp/studentsCertificate.webp";
import studentsCertificate from "../assets/studentsCertificate.png";
import parentImage1 from "../assets/parent/parent1.png";

/* Assets - Projects */
import project1WebP from "../assets/webp/project1.webp";
import project1 from "../assets/project1.png";
import project2WebP from "../assets/webp/project2.webp";
import project2 from "../assets/project2.png";
import project3WebP from "../assets/webp/project3.webp";
import project3 from "../assets/project3.png";
import project4WebP from "../assets/webp/project4.webp";
import project4 from "../assets/project4.png";
import project5WebP from "../assets/webp/project5.webp";
import project5 from "../assets/project5.png";
import project6WebP from "../assets/webp/project6.webp";
import project6 from "../assets/project6.png";

/* Assets - Students */
import studentImage1WebP from "../assets/webp/student/student1.webp";
import studentImage1 from "../assets/student/student1.png";
import studentImage2WebP from "../assets/webp/student/student2.webp";
import studentImage2 from "../assets/student/student2.png";
import studentImage3WebP from "../assets/webp/student/student3.webp";
import studentImage3 from "../assets/student/student3.png";
import studentImage4WebP from "../assets/webp/student/student4.webp";
import studentImage4 from "../assets/student/student4.png";
import studentImage5WebP from "../assets/webp/student/student5.webp";
import studentImage5 from "../assets/student/student5.png";
import studentImage6WebP from "../assets/webp/student/student6.webp";
import studentImage6 from "../assets/student/student6.png";

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
};

const fadeInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8 } }
};

// Responsive image sizes for srcset
const heroImageSrcset = [
  { src: hero320w, width: 320 },
  { src: hero480w, width: 480 },
  { src: hero640w, width: 640 },
  { src: hero655w, width: 655 },
  { src: hero768w, width: 768 },
  { src: hero1024w, width: 1024 },
];

/* ====================================
   DATA CONSTANTS
   ==================================== */

const courseSets = [
  [
    {
      id: 4,
      title: "Web Development",
      subtitle: "Build modern, responsive websites and web applications",
      description: "Master HTML, CSS, JavaScript, and React to create stunning, functional websites that work across all devices.",
      badge: "Popular",
      badgeColor: "bg-orange-100 text-orange-800",
      icon: <Globe className="h-8 w-8" />,
      ageRange: "Ages 12+",
      grades: "Grades 7-12",
      students: "280+ students",
      lessons: "84 Lessons",
      duration: "8-10 months",
      features: ["Learn HTML, CSS, JavaScript & React", "Build responsive websites", "Create interactive web applications"],
      certificate: "Web Development Professional certificate",
      color: "bg-orange-50 border-orange-100",
      textColor: "text-gray-900",
      iconColor: "text-orange-600",
      headingColor: "text-orange-600",
      subtitleColor: "text-orange-700",
    },
    {
      id: 5,
      title: "Python Programming",
      subtitle: "Master Python for data science, AI, and automation",
      description: "Comprehensive Python course covering everything from basics to advanced topics including data analysis and AI applications.",
      badge: "Hot",
      badgeColor: "bg-emerald-100 text-emerald-800",
      icon: <SquareCode className="h-8 w-8" />,
      ageRange: "Ages 10+",
      grades: "Grades 5-12",
      students: "320+ students",
      lessons: "78 Lessons",
      duration: "10-12 months",
      features: ["Learn Python programming", "Data science applications", "AI and automation projects"],
      certificate: "Python Programming Specialist certification",
      color: "bg-emerald-50 border-emerald-100",
      textColor: "text-gray-900",
      iconColor: "text-emerald-600",
      headingColor: "text-emerald-600",
      subtitleColor: "text-emerald-700",
    },
    {
      id: 6,
      title: "Creative Design",
      subtitle: "Unleash your creativity through digital art and design",
      description: "Learn design principles, digital art techniques, and creative thinking to express yourself through visual media.",
      badge: "Creative",
      badgeColor: "bg-pink-100 text-pink-800",
      icon: <Palette className="h-8 w-8" />,
      ageRange: "Ages 8+",
      grades: "Grades 3-12",
      students: "150+ students",
      lessons: "60 Lessons",
      duration: "6-8 months",
      features: ["Learn digital art techniques", "Master design principles", "Develop creative thinking"],
      certificate: "Creative Design Specialist certificate",
      color: "bg-pink-50 border-pink-100",
      textColor: "text-gray-900",
      iconColor: "text-pink-600",
      headingColor: "text-pink-600",
      subtitleColor: "text-pink-700",
    },
  ],
  [
    {
      id: 7,
      title: "Mobile App Development",
      subtitle: "Build iOS & Android apps with modern technologies",
      description: "Learn to create mobile applications using React Native and Flutter for both iOS and Android platforms.",
      badge: "Advanced",
      badgeColor: "bg-indigo-100 text-indigo-800",
      icon: <Smartphone className="h-8 w-8" />,
      ageRange: "Ages 14+",
      grades: "Grades 9-12",
      students: "180+ students",
      lessons: "72 Lessons",
      duration: "8-10 months",
      features: ["React Native & Flutter development", "Cross-platform app creation", "App store deployment"],
      certificate: "Mobile App Developer certification",
      color: "bg-indigo-50 border-indigo-100",
      textColor: "text-gray-900",
      iconColor: "text-indigo-600",
      headingColor: "text-indigo-600",
      subtitleColor: "text-indigo-700",
    },
    {
      id: 8,
      title: "Game Development",
      subtitle: "Create amazing 2D and 3D games with professional tools",
      description: "Design and develop interactive games using Unity and other game development platforms with engaging gameplay mechanics.",
      badge: "Fun",
      badgeColor: "bg-red-100 text-red-800",
      icon: <GamepadIcon className="h-8 w-8" />,
      ageRange: "Ages 12+",
      grades: "Grades 7-12",
      students: "220+ students",
      lessons: "84 Lessons",
      duration: "9-11 months",
      features: ["Unity game development", "2D and 3D game creation", "Interactive gameplay design"],
      certificate: "Game Developer Professional certificate",
      color: "bg-red-50 border-red-100",
      textColor: "text-gray-900",
      iconColor: "text-red-600",
      headingColor: "text-red-600",
      subtitleColor: "text-red-700",
    },
    {
      id: 9,
      title: "Data Science",
      subtitle: "Analyze data and build intelligent systems with AI",
      description: "Master data analysis, machine learning, and artificial intelligence using Python, pandas, and modern data tools.",
      badge: "Future",
      badgeColor: "bg-teal-100 text-teal-800",
      icon: <BarChart className="h-8 w-8" />,
      ageRange: "Ages 16+",
      grades: "Grades 11-12",
      students: "190+ students",
      lessons: "90 Lessons",
      duration: "12-15 months",
      features: ["Data analysis and visualization", "Machine learning algorithms", "AI model development"],
      certificate: "Data Science & AI Specialist certification",
      color: "bg-teal-50 border-teal-100",
      textColor: "text-gray-900",
      iconColor: "text-teal-600",
      headingColor: "text-teal-600",
      subtitleColor: "text-teal-700",
    },
  ],
];

const pricingPlans = [
  {
    name: "Plus",
    price: "6",
    originalPrice: "9",
    discount: "33% off",
    type: "Small group (4–5 students)",
    headerClass: "plus",
    features: ["Fun & engaging live group classes (60 minutes each)", "2 lessons per week — 8 fun & engaging classes per month", "Focused attention in every class"],
    restriction: "No rescheduling of classes available",
  },
  {
    name: "Premier",
    price: "12",
    originalPrice: "18",
    discount: "33% off",
    type: "Micro group (2–3 students)",
    headerClass: "premier",
    popular: true,
    features: ["Personalized live group classes (60 minutes each)", "2 lessons per week — 8 fun & engaging classes per month", "Focused attention in every class", "Reschedule mutually with your class buddies"],
  },
  {
    name: "Prime",
    price: "15",
    originalPrice: "20",
    discount: "25% off",
    type: "Private 1-on-1 tutoring",
    headerClass: "prime",
    features: ["1:1 personalized live classes (45 minutes each)", "2–3 lessons per week — flexible scheduling", "Personalized attention in every class", "Unlimited rescheduling at your convenience"],
  },
];

const whyLearnReasons = [
  { icon: Code, title: "Problem Solving", description: "Coding teaches kids to break down complex problems into manageable steps.", color: "from-blue-500 to-blue-600" },
  { icon: Brain, title: "Logical Thinking", description: "Enhances logical reasoning and structured thinking capabilities.", color: "from-purple-500 to-purple-600" },
  { icon: Rocket, title: "Creativity", description: "Empowers children to bring their ideas to life through digital creation.", color: "from-pink-500 to-pink-600" },
  { icon: Users, title: "Future Skills", description: "Prepares students for a digital future with essential tech skills.", color: "from-emerald-500 to-emerald-600" },
];

const teacherFeatures = [
  "Expert instructors with real-world coding experience",
  "Personalized attention and feedback for every student",
  "Engaging, project-based curriculum designed for kids",
  "Supportive learning environment that fosters creativity",
];

const studentProjects = [
  { id: 1, studentName: "Hanikar Riyad", grade: "Grade 1", project: "Solar System", category: "Animation Development", image: studentImage1, projectImage: project1 },
  { id: 2, studentName: "Mohammad Jamik Nawaraj", grade: "Grade 5", project: "Color Game", category: "Scratch", image: studentImage2, projectImage: project2 },
  { id: 3, studentName: "Abdullah Al Saud", grade: "Grade 7", project: "Life Cycle of a Butterfly", category: "Animation", image: studentImage3, projectImage: project3 },
  { id: 4, studentName: "Mahtabin Mutasir", grade: "Grade 11", project: "Rock, Paper, Scissors", category: "Python", image: studentImage4, projectImage: project4 },
  { id: 5, studentName: "Nasima Akter", grade: "Grade 9", project: "My Dreams", category: "Web Development", image: studentImage5, projectImage: project5 },
  { id: 6, studentName: "Marina Sanskova", grade: "Grade 11", project: "Registration Form", category: "Python", image: studentImage6, projectImage: project6 },
];

const certifications = [
  { name: "Young Scratch Developer", level: "Beginner", icon: <Sparkles className="w-6 h-6" />, color: "from-blue-400 to-cyan-400" },
  { name: "Python Programmer", level: "Intermediate", icon: <Zap className="w-6 h-6" />, color: "from-green-400 to-emerald-500" },
  { name: "Web Developer", level: "Intermediate", icon: <Globe className="w-6 h-6" />, color: "from-purple-400 to-pink-500" },
  { name: "Code Oracle", level: "Expert", icon: <Award className="w-6 h-6" />, color: "from-yellow-400 to-amber-500" },
];

const certFeatures = [
  { icon: ShieldCheck, title: "STEM.org Accredited", description: "Industry-recognized certifications that stand out", color: "text-blue-600", bgColor: "bg-blue-50", borderColor: "border-blue-100" },
  { icon: Sparkles, title: "Digital Badges", description: "Shareable achievements for portfolios & resumes", color: "text-purple-600", bgColor: "bg-purple-50", borderColor: "border-purple-100" },
  { icon: Download, title: "Instant Download", description: "High-quality PDF certificates ready to print", color: "text-green-600", bgColor: "bg-green-50", borderColor: "border-green-100" },
  { icon: Share2, title: "Social Sharing", description: "Showcase achievements on social platforms", color: "text-pink-600", bgColor: "bg-pink-50", borderColor: "border-pink-100" },
];

const whyChooseFeatures = [
  { icon: "🤖", title: "AI-Powered Learning", description: "Personalized curriculum that adapts to your child's learning pace and style" },
  { icon: "👨‍🏫", title: "Expert Instructors", description: "Learn from industry professionals with years of coding and teaching experience" },
  { icon: "🏆", title: "STEM Certified", description: "All our courses are accredited by STEM.org for quality assurance" },
  { icon: "🎮", title: "Project-Based Learning", description: "Build real projects, games, and applications while learning core concepts" },
  { icon: "📱", title: "Interactive Platform", description: "Engaging, hands-on coding environment with instant feedback" },
  { icon: "🌟", title: "Progress Tracking", description: "Detailed analytics and progress reports for parents and students" },
];

const testimonials = [
  { id: 1, name: "Mahtabin Mutasir", role: "Age 12", content: "Learning to code here has been amazing! I've built so many cool projects and my problem-solving skills have really improved. The classes are super fun and engaging.", rating: 5, image: studentImage4 },
  { id: 2, name: "Mohammad Jamik Nawaraj", role: "Age 10", content: "I love coming to coding class! It's so much fun to build games and see my ideas come to life. The teachers are really helpful and make everything easy to understand.", rating: 5, image: studentImage2 },
  { id: 3, name: "Abdullah Al Saud", role: "Age 12", content: "I've been learning to code here for a while now, and it's been so much fun! The classes are interactive and the teachers are really patient. I've made some great friends too.", rating: 5, image: studentImage3 },
  { id: 4, name: "Sabrina Rahman", role: "Parent of a 9-year-old student", content: "My child absolutely loves the coding classes! It's incredible to see how quickly they've picked up complex concepts and the confidence they've gained. Highly recommend!", rating: 5, image: parentImage1 },
];

const stats = [
  { icon: Users, value: "10k+", label: "Students" },
  { icon: Star, value: "4.9", label: "Rating" },
  { icon: GraduationCap, value: "500+", label: "Teachers" },
  { icon: Trophy, value: "50+", label: "Awards" },
];

const getProjectWebP = (src) => {
  if (src === project1) return project1WebP;
  if (src === project2) return project2WebP;
  if (src === project3) return project3WebP;
  if (src === project4) return project4WebP;
  if (src === project5) return project5WebP;
  if (src === project6) return project6WebP;
  return null;
};

const getStudentWebP = (src) => {
  if (src === studentImage1) return studentImage1WebP;
  if (src === studentImage2) return studentImage2WebP;
  if (src === studentImage3) return studentImage3WebP;
  if (src === studentImage4) return studentImage4WebP;
  if (src === studentImage5) return studentImage5WebP;
  if (src === studentImage6) return studentImage6WebP;
  return null;
};

export default function HomePage() {
  const navigate = useNavigate();
  const [ctaCountryCode, setCtaCountryCode] = useState("");
  const [ctaPhone, setCtaPhone] = useState("");
  const [currentCourseSet, setCurrentCourseSet] = useState(0);
  const [currentCourseIndex, setCurrentCourseIndex] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [testimonialDirection, setTestimonialDirection] = useState(1);
  const allCourses = courseSets.flat();

  const nextCourse = () => setCurrentCourseIndex((prev) => (prev + 1) % allCourses.length);
  const prevCourse = () => setCurrentCourseIndex((prev) => (prev - 1 + allCourses.length) % allCourses.length);
  const nextCourseSet = () => setCurrentCourseSet((prev) => (prev + 1) % courseSets.length);
  const prevCourseSet = () => setCurrentCourseSet((prev) => (prev - 1 + courseSets.length) % courseSets.length);

  const nextTestimonial = () => {
    setTestimonialDirection(1);
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };
  const prevTestimonial = () => {
    setTestimonialDirection(-1);
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonialDirection(1);
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Initialize Lenis for smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: "vertical",
      gestureDirection: "vertical",
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const handlePhoneChange = (fullPhoneNumber) => {
    // Extract country code and phone number from the full number
    const [countryCode, ...phoneParts] = fullPhoneNumber.split(" ");
    const phoneNumber = phoneParts.join("");

    setCtaCountryCode(countryCode);
    setCtaPhone(phoneNumber);
  };

  const forwardToRegister = async () => {
    if (!ctaPhone || !ctaCountryCode) {
      toast.error("Please enter a valid phone number");
      return;
    }

    // In demo mode, we just show a success toast
    toast.success("Thanks for your interest! Registration is disabled in this demo.");
  };

  return (
    <div className="homepage-container min-h-screen overflow-x-hidden">
      {/* ============================================
          HERO SECTION
          ============================================ */}
      <section className="hero-modern mt-20">
        <div className="hero-grid-pattern"></div>

        {/* Floating Shapes */}
        <div className="floating-shape floating-shape-1"></div>
        <div className="floating-shape floating-shape-2"></div>
        <div className="floating-shape floating-shape-3"></div>

        {/* Code Symbols */}
        <span className="code-symbol code-symbol-1">{'<>'}</span>
        <span className="code-symbol code-symbol-2">{'/>'}</span>
        <span className="code-symbol code-symbol-3">{'{ }'}</span>
        <span className="code-symbol code-symbol-4">{'<div>'}</span>

        <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 sm:py-12 md:py-6 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[80vh]">
            {/* Left Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="text-left space-y-6 lg:space-y-8"
            >
              <motion.div variants={fadeInUp} className="hero-badge">
                <Sparkles className="w-4 h-4" />
                <span>Top Rated Coding Platform for Kids</span>
              </motion.div>

              <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-tight text-slate-800 font-semibold">
                Build Your Child's{" "}
                <span className="bg-gradient-to-r from-[#5AA0E6] to-[#5ABEFA] bg-clip-text text-transparent">Coding Future</span>
              </motion.h1>

              <motion.p variants={fadeInUp} className="text-lg sm:text-xl text-slate-600 max-w-xl leading-relaxed">
                Join 1,000+ students learning to code through interactive,
                project-based lessons with expert instructors.
              </motion.p>

              {/* CTA Card */}
              <motion.div variants={fadeInUp} className="w-full max-w-xl bg-gradient-to-br from-white/95 to-slate-50/90 border border-[rgba(90,160,230,0.25)] rounded-2xl sm:rounded-3xl backdrop-blur-[24px] shadow-[0_8px_32px_rgba(90,160,230,0.15),0_2px_8px_rgba(0,0,0,0.05),inset_0_1px_0_rgba(255,255,255,0.8)] p-4 sm:p-6">
                <h2 className="text-xl sm:text-2xl mb-4 text-slate-800 font-semibold">
                  Start Your <span className="bg-gradient-to-r from-[#5AA0E6] to-[#5ABEFA] bg-clip-text text-transparent">Free Trial</span> Today!
                </h2>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="hero-phone" className="block text-sm font-semibold text-slate-600 mb-2">
                      Enter Your Phone Number
                    </label>
                    <div className="flex flex-col md:flex-row gap-2 md:gap-3">
                      <div className="flex-1 min-w-0">
                        <PhoneInput value={ctaPhone} onChange={handlePhoneChange} placeholder="Enter Phone Number" variant="light" />
                      </div>
                      <button
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-1 text-sm font-bold text-white bg-gradient-to-r from-[#5AA0E6] to-[#5ABEFA] border-none rounded-lg cursor-pointer transition-all duration-300 shadow-[0_4px_16px_rgba(90,160,230,0.4),0_2px_4px_rgba(0,0,0,0.1)] whitespace-nowrap hover:translate-y-[-3px] hover:scale-[1.02] hover:shadow-[0_8px_24px_rgba(90,160,230,0.5),0_4px_8px_rgba(0,0,0,0.1)] hover:bg-gradient-to-r hover:from-[#4889C7] hover:to-[#5AA0E6] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:scale-100"
                        onClick={forwardToRegister}
                      >
                        Book Free Trial <ArrowRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-slate-500 flex items-center gap-2">
                    <Code2 className="w-4 h-4" />
                    No credit card required • 100% Free
                  </p>
                </div>
              </motion.div>

              {/* Stats Grid */}
              <motion.div variants={fadeInUp} className="stats-grid-minimal">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    variants={scaleIn}
                    className="stat-item-minimal"
                  >
                    <div className="stat-icon-minimal">
                      <stat.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                    </div>
                    <div className="stat-value-minimal">{stat.value}</div>
                    <div className="stat-label-minimal">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Content - Hero Image */}
            <motion.div initial="hidden" animate="visible" variants={fadeInRight} className="relative hidden lg:block">
              <motion.div
                animate={{ y: [-10, 10] }}
                transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                className="hero-image-frame"
              >
                <img src={heroImage} alt="Happy child learning to code" className="w-full h-auto rounded-2xl" loading="eager" />
              </motion.div>

              {/* Floating Code Cards */}
              <div className="floating-code-card floating-code-card-1">
                <code className="text-emerald-500">const future = "bright";</code>
              </div>
              <div className="floating-code-card floating-code-card-2">
                <code className="text-amber-500">{"function learn() {"}</code>
              </div>
              <div className="floating-code-card floating-code-card-3">
                <code className="text-purple-500">{"<CodeMaster />"}</code>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          COURSES SECTION
          ============================================ */}
      <section id="courses" className="section-modern section-alt">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-header">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="section-badge">Our Courses</span>
              <h2 className="section-title">Choose Your <span className="section-title-highlight">Learning Journey</span></h2>
              <p className="section-subtitle">From coding and math to creative design and data science, we have the perfect course for every learner.</p>
            </motion.div>
          </div>

          {/* Desktop View */}
          <div className="hidden lg:block relative">
            <button className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md hover:shadow-lg border border-gray-200 rounded-full p-3" onClick={prevCourseSet}>
              <ChevronLeft className="h-6 w-6 text-gray-700" />
            </button>
            <button className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md hover:shadow-lg border border-gray-200 rounded-full p-3" onClick={nextCourseSet}>
              <ChevronRight className="h-6 w-6 text-gray-700" />
            </button>

            <div className="overflow-hidden mx-16">
              <div className="flex transition-transform duration-700" style={{ transform: `translateX(-${currentCourseSet * 100}%)` }}>
                {courseSets.map((courseSet, setIndex) => (
                  <div key={setIndex} className="w-full flex-shrink-0">
                    <div className="grid grid-cols-3 gap-8">
                      {courseSet.map((course) => (
                        <motion.div key={course.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ scale: 1.02 }}
                          className={`${course.color} border-2 rounded-xl shadow-sm hover:shadow-md transition-all p-6`}>
                          <div className="flex items-start justify-between mb-4">
                            <div className={`p-3 rounded-lg ${course.iconColor} bg-white/50`}>{course.icon}</div>
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${course.badgeColor}`}>{course.badge}</span>
                          </div>
                          <h3 className={`text-xl font-bold mb-2 ${course.headingColor}`}>{course.title}</h3>
                          <p className="text-sm text-gray-600 mb-4">{course.description}</p>
                          <div className="grid grid-cols-2 gap-2 text-sm mb-4">
                            <div><div className="font-semibold">{course.ageRange}</div><div className="text-gray-500">{course.grades}</div></div>
                            <div><div className="font-semibold">{course.students}</div><div className="text-gray-500">{course.lessons}</div></div>
                          </div>
                          <div className="space-y-1 mb-4">
                            {course.features.map((f, i) => (
                              <div key={i} className="flex items-center gap-2 text-xs">
                                <CheckCircle className="h-3 w-3 text-green-500" />
                                <span className="text-gray-700">{f}</span>
                              </div>
                            ))}
                          </div>
                          <button className="w-full btn-brand-outline text-sm">See Details <ArrowRight className="ml-2 h-4 w-4" /></button>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center mt-8 space-x-2">
              {courseSets.map((_, index) => (
                <button key={index} className={`w-3 h-3 rounded-full transition-all ${index === currentCourseSet ? "bg-primary scale-125" : "bg-gray-300"}`} onClick={() => setCurrentCourseSet(index)} />
              ))}
            </div>
          </div>

          {/* Mobile View */}
          <div className="lg:hidden relative">
            <div className="flex justify-between items-center mb-6">
              <button className="bg-white shadow-md border rounded-full p-3" onClick={prevCourse}><ChevronLeft className="h-5 w-5" /></button>
              <span className="text-sm text-gray-600">{currentCourseIndex + 1} / {allCourses.length}</span>
              <button className="bg-white shadow-md border rounded-full p-3" onClick={nextCourse}><ChevronRight className="h-5 w-5" /></button>
            </div>
            <div className="overflow-hidden">
              <div className="flex transition-transform duration-500" style={{ transform: `translateX(-${currentCourseIndex * 100}%)` }}>
                {allCourses.map((course) => (
                  <div key={course.id} className="w-full flex-shrink-0 px-2">
                    <div className={`${course.color} border-2 rounded-xl p-6`}>
                      <div className="flex items-start justify-between mb-4">
                        <div className={`p-3 rounded-lg ${course.iconColor} bg-white/50`}>{course.icon}</div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${course.badgeColor}`}>{course.badge}</span>
                      </div>
                      <h3 className={`text-xl font-bold mb-2 ${course.headingColor}`}>{course.title}</h3>
                      <p className="text-sm text-gray-600 mb-4">{course.description}</p>
                      <button className="w-full btn-brand">Try Free Lesson</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          PRICING SECTION
          ============================================ */}
      <section className="section-modern">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-header">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span className="section-badge">Pricing Plans</span>
              <h2 className="section-title">3 Flexible Plans to Suit Your <span className="section-title-highlight">Child's Learning</span></h2>
              <p className="section-subtitle">Choose the plan that best fits your schedule and learning style.</p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}
                className={`pricing-card flex flex-col ${plan.popular ? 'ring-2 ring-primary' : ''}`}>
                <div className={`pricing-card-header ${plan.headerClass} text-center`}>
                  {plan.popular && <span className="inline-block bg-primary text-white text-xs font-bold px-3 py-1 rounded-full mb-2">Most Popular</span>}
                  <h3 className="text-2xl font-bold text-slate-800">{plan.name}</h3>
                  <p className="text-sm text-slate-600 mt-1">{plan.type}</p>
                </div>
                <div className="pricing-card-body flex-1 flex flex-col">
                  <button className="btn-brand-outline w-full mb-6" onClick={() => toast.success("This feature is disabled for the demo.")}>Try a free lesson</button>
                  <ul className="space-y-4 flex-1">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="feature-check">
                        <div className="feature-check-icon"><CheckCircle className="h-3.5 w-3.5" /></div>
                        <span className="feature-check-text">{feature}</span>
                      </li>
                    ))}
                    {plan.restriction && (
                      <li className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-100 flex items-center justify-center"><X className="h-3.5 w-3.5 text-red-500" /></div>
                        <span className="text-slate-500 text-sm">{plan.restriction}</span>
                      </li>
                    )}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          WHY LEARN CODING SECTION
          ============================================ */}
      <section className="section-modern section-alt">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-header">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span className="section-badge">Why Coding?</span>
              <h2 className="section-title">Why Should Children <span className="section-title-highlight">Learn Coding</span>?</h2>
              <p className="section-subtitle">Coding isn't just about programming—it's about developing essential life skills for the future.</p>
            </motion.div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {whyLearnReasons.map((reason, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="card-modern text-center">
                <div className={`card-icon mx-auto bg-gradient-to-br ${reason.color}`}><reason.icon className="h-7 w-7 text-white" /></div>
                <h3 className="card-title">{reason.title}</h3>
                <p className="card-description">{reason.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          TEACHERS SECTION
          ============================================ */}
      <section className="section-modern">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative w-full lg:w-1/2">
              <WebPImage webpSrc={teachersImageWebP} fallbackSrc={teachersImage} alt="Our experienced teachers" className="w-full h-auto rounded-3xl shadow-xl" />
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary/20 to-primary-light/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-purple-400/15 to-pink-400/15 rounded-full blur-xl"></div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="w-full lg:w-1/2 space-y-8">
              <div>
                <span className="section-badge">Expert Teachers</span>
                <h2 className="section-title mt-4">Learn from <span className="section-title-highlight">Experienced</span> Teachers</h2>
                <p className="text-lg text-slate-600 leading-relaxed mt-4">Our hand-picked tutors ensure the best learning experience for your child.</p>
              </div>
              <div className="space-y-4">
                {teacherFeatures.map((item, index) => (
                  <div key={index} className="feature-check">
                    <div className="feature-check-icon"><CheckCircle className="h-3.5 w-3.5" /></div>
                    <span className="feature-check-text font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <button className="btn-brand" onClick={() => toast.success("This feature is disabled for the demo.")}>Meet Our Teachers <ArrowRight className="w-5 h-5" /></button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          STUDENT PROJECTS SECTION
          ============================================ */}
      <section className="section-modern section-alt">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-header">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span className="section-badge">Student Work</span>
              <h2 className="section-title">See What Our Students Have <span className="section-title-highlight">Created</span></h2>
            </motion.div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {studentProjects.map((project, index) => (
              <motion.div key={project.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="card-modern p-0 overflow-hidden">
                <div className="relative h-48 bg-gradient-to-br from-primary/10 to-primary-light/10">
                  <WebPImage webpSrc={getProjectWebP(project.projectImage)} fallbackSrc={project.projectImage} alt={project.project} className="w-full h-full object-cover" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-primary">{project.grade}</div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <WebPImage webpSrc={getStudentWebP(project.image)} fallbackSrc={project.image} alt={project.studentName} className="w-12 h-12 rounded-full object-cover border-2 border-primary" />
                    <div>
                      <div className="font-bold text-gray-900">{project.studentName}</div>
                      <p className="text-sm text-gray-600">{project.category}</p>
                    </div>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-3">{project.project}</h4>
                  <button className="w-full btn-brand">View Project</button>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button className="btn-brand-outline mr-4" onClick={() => toast.success("This feature is disabled for the demo.")}>View More Projects</button>
            <button className="btn-brand" onClick={() => toast.success("This feature is disabled for the demo.")}>Try a Free Lesson</button>
          </div>
        </div>
      </section>

      {/* ============================================
          CERTIFICATIONS SECTION
          ============================================ */}
      <section className="section-modern">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-header">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span className="section-badge">Certifications</span>
              <h2 className="section-title">Earn <span className="section-title-highlight">Industry-Recognized</span> Certifications</h2>
              <p className="section-subtitle">Validate your skills with certifications that open doors to opportunities.</p>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <WebPImage webpSrc={studentsCertificateWebP} fallbackSrc={studentsCertificate} alt="Students with certificates" className="w-full h-auto rounded-3xl shadow-2xl" />
              <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl shadow-xl flex items-center justify-center">
                <Trophy className="w-8 h-8 text-white" />
              </motion.div>
            </motion.div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-3"><BookOpen className="w-6 h-6 text-primary" />Certification Pathway</h3>
              {certifications.map((cert, index) => (
                <motion.div key={index} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}
                  className="card-modern p-4 flex items-center gap-4 cursor-pointer">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${cert.color} flex items-center justify-center text-white`}>{cert.icon}</div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900">{cert.name}</h4>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${cert.level === 'Beginner' ? 'bg-blue-100 text-blue-600' : cert.level === 'Intermediate' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>{cert.level}</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certFeatures.map((feature, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}
                className={`${feature.bgColor} rounded-2xl p-6 border-2 border-gray-100`}>
                <div className={`w-12 h-12 rounded-xl ${feature.bgColor} flex items-center justify-center mb-4`}><feature.icon className={`w-6 h-6 ${feature.color}`} /></div>
                <h4 className="font-bold text-gray-900 mb-2">{feature.title}</h4>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          WHY CHOOSE CODINZY SECTION
          ============================================ */}
      <section className="section-modern section-alt">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-header">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span className="section-badge">Our Difference</span>
              <h2 className="section-title">Why Choose <span className="section-title-highlight">Codinzy</span>?</h2>
              <p className="section-subtitle">Our AI-powered platform provides personalized learning experiences that adapt to each student's pace.</p>
            </motion.div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {whyChooseFeatures.map((feature, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="card-modern text-center">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="card-title">{feature.title}</h3>
                <p className="card-description">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          TESTIMONIALS SECTION
          ============================================ */}
      <section className="section-modern">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-header">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span className="section-badge">Testimonials</span>
              <h2 className="section-title">What <span className="section-title-highlight">Parents</span> Say</h2>
              <p className="section-subtitle">Hear from parents whose children have transformed their futures through coding education.</p>
            </motion.div>
          </div>

          <div className="relative max-w-5xl mx-auto">
            <button className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md border rounded-md p-2" onClick={prevTestimonial}><ChevronLeft className="h-6 w-6" /></button>
            <button className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md border rounded-md p-2" onClick={nextTestimonial}><ChevronRight className="h-6 w-6" /></button>

            <div className="overflow-hidden mx-12">
              <AnimatePresence mode="wait">
                <motion.div key={currentTestimonial} initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }} transition={{ duration: 0.3 }}>
                  <div className="testimonial-card text-center p-8 lg:p-12">
                    <div className="flex justify-center mb-6">
                      {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                        <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <blockquote className="text-lg text-gray-700 mb-8 italic">"{testimonials[currentTestimonial].content}"</blockquote>
                    <div className="flex items-center justify-center gap-4">
                      <WebPImage webpSrc={getStudentWebP(testimonials[currentTestimonial].image)} fallbackSrc={testimonials[currentTestimonial].image} alt={testimonials[currentTestimonial].name} className="w-16 h-16 rounded-full object-cover" />
                      <div className="text-left">
                        <div className="font-bold text-gray-900">{testimonials[currentTestimonial].name}</div>
                        <div className="text-gray-600">{testimonials[currentTestimonial].role}</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button key={index} className={`w-3 h-3 rounded-full transition-all ${index === currentTestimonial ? "bg-primary scale-125" : "bg-gray-300"}`}
                  onClick={() => { setTestimonialDirection(index > currentTestimonial ? 1 : -1); setCurrentTestimonial(index); }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CtaSection />

      {/* Footer */}
      <Footer />
    </div>
  );
}
