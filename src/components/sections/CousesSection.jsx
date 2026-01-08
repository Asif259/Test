import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  ArrowRight,
  Globe,
  SquareCode,
  Palette,
  Smartphone,
  GamepadIcon,
  BarChart,
} from "lucide-react";
import { motion } from "framer-motion";

export default function CoursesSection() {
  const [currentCourseSet, setCurrentCourseSet] = useState(0);
  const [currentCourseIndex, setCurrentCourseIndex] = useState(0);

  const courseSets = [
    [
      {
        id: 4,
        title: "Web Development",
        subtitle: "Build modern, responsive websites and web applications",
        description:
          "Master HTML, CSS, JavaScript, and React to create stunning, functional websites that work across all devices.",
        badge: "Popular",
        badgeColor: "bg-orange-100 text-orange-800",
        icon: <Globe className="h-8 w-8" />,
        ageRange: "Ages 12+",
        grades: "Grades 7-12",
        students: "280+ students",
        lessons: "84 Lessons",
        duration: "8-10 months",
        features: [
          "Learn HTML, CSS, JavaScript & React",
          "Build responsive websites",
          "Create interactive web applications",
        ],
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
        description:
          "Comprehensive Python course covering everything from basics to advanced topics including data analysis and AI applications.",
        badge: "Hot",
        badgeColor: "bg-emerald-100 text-emerald-800",
        icon: <SquareCode className="h-8 w-8" />,
        ageRange: "Ages 10+",
        grades: "Grades 5-12",
        students: "320+ students",
        lessons: "78 Lessons",
        duration: "10-12 months",
        features: [
          "Learn Python programming",
          "Data science applications",
          "AI and automation projects",
        ],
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
        description:
          "Learn design principles, digital art techniques, and creative thinking to express yourself through visual media.",
        badge: "Creative",
        badgeColor: "bg-pink-100 text-pink-800",
        icon: <Palette className="h-8 w-8" />,
        ageRange: "Ages 8+",
        grades: "Grades 3-12",
        students: "150+ students",
        lessons: "60 Lessons",
        duration: "6-8 months",
        features: [
          "Learn digital art techniques",
          "Master design principles",
          "Develop creative thinking",
        ],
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
        description:
          "Learn to create mobile applications using React Native and Flutter for both iOS and Android platforms.",
        badge: "Advanced",
        badgeColor: "bg-indigo-100 text-indigo-800",
        icon: <Smartphone className="h-8 w-8" />,
        ageRange: "Ages 14+",
        grades: "Grades 9-12",
        students: "180+ students",
        lessons: "72 Lessons",
        duration: "8-10 months",
        features: [
          "React Native & Flutter development",
          "Cross-platform app creation",
          "App store deployment",
        ],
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
        description:
          "Design and develop interactive games using Unity and other game development platforms with engaging gameplay mechanics.",
        badge: "Fun",
        badgeColor: "bg-red-100 text-red-800",
        icon: <GamepadIcon className="h-8 w-8" />,
        ageRange: "Ages 12+",
        grades: "Grades 7-12",
        students: "220+ students",
        lessons: "84 Lessons",
        duration: "9-11 months",
        features: [
          "Unity game development",
          "2D and 3D game creation",
          "Interactive gameplay design",
        ],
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
        description:
          "Master data analysis, machine learning, and artificial intelligence using Python, pandas, and modern data tools.",
        badge: "Future",
        badgeColor: "bg-teal-100 text-teal-800",
        icon: <BarChart className="h-8 w-8" />,
        ageRange: "Ages 16+",
        grades: "Grades 11-12",
        students: "190+ students",
        lessons: "90 Lessons",
        duration: "12-15 months",
        features: [
          "Data analysis and visualization",
          "Machine learning algorithms",
          "AI model development",
        ],
        certificate: "Data Science & AI Specialist certification",
        color: "bg-teal-50 border-teal-100",
        textColor: "text-gray-900",
        iconColor: "text-teal-600",
        headingColor: "text-teal-600",
        subtitleColor: "text-teal-700",
      },
    ],
  ];

  // Flatten all courses for mobile navigation
  const allCourses = courseSets.flat();

  const nextCourseSet = () => {
    setCurrentCourseSet((prev) => (prev + 1) % courseSets.length);
  };

  const prevCourseSet = () => {
    setCurrentCourseSet(
      (prev) => (prev - 1 + courseSets.length) % courseSets.length
    );
  };

  const nextCourse = () => {
    setCurrentCourseIndex((prev) => (prev + 1) % allCourses.length);
  };

  const prevCourse = () => {
    setCurrentCourseIndex(
      (prev) => (prev - 1 + allCourses.length) % allCourses.length
    );
  };

  const goToCourse = (index) => {
    setCurrentCourseIndex(index);
  };

  return (
    <section
      id="courses"
      className="section-modern section-alt"
    >
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="section-header">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-badge">📚 Our Courses</span>
            <h2 className="section-title">
              Choose Your <span className="section-title-highlight">Learning Journey</span>
            </h2>
            <p className="section-subtitle">
              From coding and math to creative design and data science, we have
              the perfect course for every learner's interests and goals.
            </p>
          </motion.div>
        </div>

        {/* Desktop View (3 courses per set) */}
        <div className="hidden lg:block relative">
          {/* Navigation Arrows */}
          <div className="hidden sm:block">
            <button
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110 border border-gray-200 rounded-full p-2 sm:p-3"
              onClick={prevCourseSet}
              aria-label="Previous course set"
            >
              <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 text-gray-700" aria-hidden="true" />
            </button>

            <button
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110 border border-gray-200 rounded-full p-2 sm:p-3"
              onClick={nextCourseSet}
              aria-label="Next course set"
            >
              <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 text-gray-700" aria-hidden="true" />
            </button>
          </div>

          {/* Course Cards */}
          <div className="overflow-hidden sm:mx-12 lg:mx-16 lg:pt-6">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${currentCourseSet * 100}%)`,
              }}
            >
              {courseSets.map((courseSet, setIndex) => (
                <div key={setIndex} className="w-full flex-shrink-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {courseSet.map((course, cardIndex) => (
                      <motion.div
                        key={course.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: cardIndex * 0.1 }}
                      >
                        <CourseCard course={course} />
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center mt-6 sm:mt-8 space-x-2" role="tablist" aria-label="Course sets">
            {courseSets.map((_, index) => (
              <button
                key={index}
                role="tab"
                aria-selected={index === currentCourseSet}
                aria-label={`Go to course set ${index + 1}`}
                className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${index === currentCourseSet
                  ? "bg-blue-600 scale-110 sm:scale-125"
                  : "bg-gray-300 hover:bg-gray-400"
                  }`}
                onClick={() => setCurrentCourseSet(index)}
              />
            ))}
          </div>
        </div>

        {/* Mobile View (Single course at a time) */}
        <div className="lg:hidden relative">
          {/* Navigation Arrows */}
          <div className="flex justify-between items-center mb-6">
            <button
              className="bg-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110 border border-gray-200 rounded-full p-3"
              onClick={prevCourse}
              aria-label="Previous course"
            >
              <ChevronLeft className="h-5 w-5 text-gray-700" aria-hidden="true" />
            </button>

            <div className="text-center">
              <span className="text-sm text-gray-600" aria-live="polite" aria-atomic="true">
                {currentCourseIndex + 1} / {allCourses.length}
              </span>
            </div>

            <button
              className="bg-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110 border border-gray-200 rounded-full p-3"
              onClick={nextCourse}
              aria-label="Next course"
            >
              <ChevronRight className="h-5 w-5 text-gray-700" aria-hidden="true" />
            </button>
          </div>

          {/* Single Course Card */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentCourseIndex * 100}%)`,
              }}
            >
              {allCourses.map((course, index) => (
                <div key={course.id} className="w-full flex-shrink-0 px-2">
                  <CourseCard course={course} />
                </div>
              ))}
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center mt-6 space-x-2 flex-wrap hidden lg:flex" role="tablist" aria-label="Courses">
            {allCourses.map((_, index) => (
              <button
                key={index}
                role="tab"
                aria-selected={index === currentCourseIndex}
                aria-label={`Go to course ${index + 1}: ${allCourses[index]?.title || ''}`}
                className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${index === currentCourseIndex
                  ? "bg-blue-600 scale-110"
                  : "bg-gray-300 hover:bg-gray-400"
                  }`}
                onClick={() => goToCourse(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Course Card Component
const CourseCard = ({ course }) => {
  const hoverBgClassMap = {
    "text-blue-600": "hover:bg-blue-600",
    "text-green-600": "hover:bg-green-600",
    "text-purple-600": "hover:bg-purple-600",
    "text-orange-600": "hover:bg-orange-600",
    "text-emerald-600": "hover:bg-emerald-600",
    "text-pink-600": "hover:bg-pink-600",
    "text-indigo-600": "hover:bg-indigo-600",
    "text-red-600": "hover:bg-red-600",
    "text-teal-600": "hover:bg-teal-600",
  };
  const hoverBgClass =
    hoverBgClassMap[course.headingColor] || "hover:bg-blue-600";
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className={`group hover:shadow-md transition-all duration-500 ${course.color} border-2 ${course.textColor} overflow-hidden rounded-xl shadow-sm h-full`}
    >
      <div className="p-6 sm:p-8 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between mb-4 sm:mb-6">
          <div
            className={`p-2 sm:p-3 rounded-lg ${course.iconColor} bg-white/50`}
          >
            {course.icon}
          </div>
          <span
            className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold ${course.badgeColor}`}
          >
            {course.badge}
          </span>
        </div>

        {/* Content */}
        <div className="space-y-3 sm:space-y-4 flex-grow">
          <div>
            <h3
              className={`text-xl sm:text-2xl font-bold mb-1 sm:mb-2 ${course.headingColor}`}
            >
              {course.title}
            </h3>
            <p
              className={`text-base sm:text-lg font-medium mb-2 sm:mb-3 ${course.subtitleColor}`}
            >
              {course.subtitle}
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              {course.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
            <div>
              <div className="font-semibold text-gray-900">
                {course.ageRange}
              </div>
              <div className="text-gray-600">{course.grades}</div>
            </div>
            <div>
              <div className="font-semibold text-gray-900">
                {course.students}
              </div>
              <div className="text-gray-600">{course.lessons}</div>
            </div>
          </div>

          <div className="space-y-1 sm:space-y-2">
            {course.features.map((feature, idx) => (
              <div
                key={idx}
                className="flex items-center space-x-2 text-xs sm:text-sm"
              >
                <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0 text-green-500" />
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>

          <div className="text-xs sm:text-sm text-gray-600 italic">
            {course.certificate}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 mb-3 sm:mb-4">
            <div className="text-xs sm:text-sm text-gray-600">
              Duration: {course.duration}
            </div>
            <button className="bg-blue-100 hover:bg-blue-200 text-blue-800 border-0 px-2 sm:px-3 py-1 rounded-md text-xs sm:text-sm transition-colors font-medium">
              Try Free Lesson
            </button>
          </div>
          <button
            className={`w-full ${course.headingColor === 'text-orange-600' ? 'text-orange-700' : course.headingColor} bg-white border-2 border-current transition-all duration-300 px-3 sm:px-4 py-2 sm:py-3 rounded-md inline-flex items-center justify-center font-semibold text-sm sm:text-base ${hoverBgClass} hover:text-white`}
            aria-label={`See details for ${course.title} course`}
          >
            See Details
            <ArrowRight className="ml-2 h-3 w-3 sm:h-4 sm:w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
