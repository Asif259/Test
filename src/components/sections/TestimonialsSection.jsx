import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import WebPImage from "../ui/WebPImage";
import studentImage4WebP from "../../assets/webp/student/student4.webp";
import studentImage4 from "../../assets/student/student4.png";
import studentImage2WebP from "../../assets/webp/student/student2.webp";
import studentImage2 from "../../assets/student/student2.png";
import studentImage3WebP from "../../assets/webp/student/student3.webp";
import studentImage3 from "../../assets/student/student3.png";
import parentImage1 from "../../assets/parent/parent1.png";


export default function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for next, -1 for prev
  const intervalRef = useRef(null);

  // Auto-advance testimonials
  useEffect(() => {
    const startAutoAdvance = () => {
      intervalRef.current = setInterval(() => {
        setDirection(1);
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
      }, 5000);
    };

    startAutoAdvance();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // testimonials.length is checked inside, doesn't need to be in deps

  // Reset auto-advance on manual navigation
  const resetAutoAdvance = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setTimeout(() => {
      intervalRef.current = setInterval(() => {
        setDirection(1);
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
      }, 5000);
    }, 100);
  };

  const testimonials = [
    {
      id: 1,
      name: "Mahtabin Mutasir",
      role: "Age 12",
      content:
        "Learning to code here has been amazing! I've built so many cool projects and my problem-solving skills have really improved. The classes are super fun and engaging.",
      rating: 5,
      image: studentImage4, // Will be handled by WebPImage component
    },
    {
      id: 2,
      name: "Mohammad Jamik Nawaraj",
      role: "Age 10",
      content:
        "I love coming to coding class! It's so much fun to build games and see my ideas come to life. The teachers are really helpful and make everything easy to understand.",
      rating: 5,
      image: studentImage2, // Will be handled by WebPImage component
    },
    {
      id: 3,
      name: "Abdullah Al Saud",
      role: "Age 12",
      content:
        "I've been learning to code here for a while now, and it's been so much fun! The classes are interactive and the teachers are really patient. I've made some great friends too.",
      rating: 5,
      image: studentImage3, // Will be handled by WebPImage component
    },
    {
      id: 4,
      name: "Sabrina Rahman",
      role: "Parent of a 9-year-old student",
      content:
        "My child absolutely loves the coding classes! It's incredible to see how quickly they've picked up complex concepts and the confidence they've gained. Highly recommend!",
      rating: 5,
      image: parentImage1,
    }
    
  ];

  const nextTestimonial = () => {
    setDirection(1);
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    resetAutoAdvance();
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    resetAutoAdvance();
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction > 0 ? "-100%" : "100%",
      opacity: 0,
    }),
  };

  const buttonVariants = {
    initial: { scale: 1 },
    hover: {
      scale: 1.1,
      transition: {
        duration: 0.2,
        ease: "easeOut",
      },
    },
    tap: { scale: 0.9 },
  };

  const dotVariants = {
    inactive: {
      scale: 1,
      backgroundColor: "#D1D5DB", // gray-300
    },
    active: {
      scale: 1.25,
      backgroundColor: "#2563EB", // blue-600
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
    hover: {
      scale: 1.1,
      backgroundColor: "#9CA3AF", // gray-400
      transition: {
        duration: 0.2,
        ease: "easeOut",
      },
    },
  };

  return (
    <>
      {/* Testimonials Section */}
      <motion.section
        id="testimonials"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/20 relative overflow-hidden"
      >
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="text-center mb-8 md:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 text-balance">
              What <span className="text-primary">Parents</span> Say
            </h2>
            <p className="text-[clamp(0.875rem,1vw,1rem)] text-gray-600 max-w-3xl mx-auto text-pretty px-4">
              Hear from parents whose children have transformed their futures
              through coding education.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="relative max-w-5xl mx-auto">
            {/* Navigation Arrows */}
            <motion.button
              variants={buttonVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md hover:shadow-xl border border-gray-200 rounded-md p-1 md:p-2"
              onClick={prevTestimonial}
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4 md:h-6 md:w-6" aria-hidden="true" />
            </motion.button>

            <motion.button
              variants={buttonVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md hover:shadow-xl border border-gray-200 rounded-md p-1 md:p-2"
              onClick={nextTestimonial}
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-4 w-4 md:h-6 md:w-6" aria-hidden="true" />
            </motion.button>

            {/* Testimonial Cards */}
            <div className="overflow-hidden mx-8 md:mx-12">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={currentTestimonial}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 },
                  }}
                >
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 border-0 shadow-md md:shadow-xl rounded-lg">
                    <div className="p-6 md:p-8 lg:p-12 text-center">
                      <div className="flex justify-center mb-4 md:mb-6">
                        {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 md:h-5 md:w-5 lg:h-6 lg:w-6 text-yellow-400 fill-current"
                          />
                        ))}
                      </div>

                      <blockquote className="text-[clamp(0.875rem,1vw,1rem)] text-gray-700 mb-6 md:mb-8 leading-relaxed italic">
                        "{testimonials[currentTestimonial].content}"
                      </blockquote>

                      <div className="flex items-center justify-center space-x-3 md:space-x-4">
                        {testimonials[currentTestimonial].image === studentImage4 ? (
                          <WebPImage
                            webpSrc={studentImage4WebP}
                            fallbackSrc={studentImage4}
                            alt={testimonials[currentTestimonial].name}
                            className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:w-16 rounded-full object-cover"
                            width="64"
                            height="64"
                            sizes="(max-width: 768px) 48px, (max-width: 1024px) 56px, 64px"
                          />
                        ) : testimonials[currentTestimonial].image === studentImage2 ? (
                          <WebPImage
                            webpSrc={studentImage2WebP}
                            fallbackSrc={studentImage2}
                            alt={testimonials[currentTestimonial].name}
                            className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:w-16 rounded-full object-cover"
                            width="64"
                            height="64"
                            sizes="(max-width: 768px) 48px, (max-width: 1024px) 56px, 64px"
                          />
                        ) : testimonials[currentTestimonial].image === studentImage3 ? (
                          <WebPImage
                            webpSrc={studentImage3WebP}
                            fallbackSrc={studentImage3}
                            alt={testimonials[currentTestimonial].name}
                            className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:w-16 rounded-full object-cover"
                            width="64"
                            height="64"
                            sizes="(max-width: 768px) 48px, (max-width: 1024px) 56px, 64px"
                          />
                        ) : (
                          <img
                            src={testimonials[currentTestimonial].image || "/placeholder.svg"}
                            alt={testimonials[currentTestimonial].name}
                            className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:w-16 rounded-full object-cover"
                            width="64"
                            height="64"
                          />
                        )}
                        <div className="text-left">
                          <div className="font-bold text-gray-900 text-[clamp(0.875rem,1vw,1rem)]">
                            {testimonials[currentTestimonial].name}
                          </div>
                          <div className="text-gray-600 text-[clamp(0.875rem,1vw,1rem)]">
                            {testimonials[currentTestimonial].role}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Pagination Dots */}
            <motion.div
              variants={itemVariants}
              className="flex justify-center mt-6 md:mt-8 space-x-1 md:space-x-2"
            >
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  variants={dotVariants}
                  initial="inactive"
                  animate={index === currentTestimonial ? "active" : "inactive"}
                  whileHover="hover"
                  className="w-3 h-3 hidden lg:flex rounded-full transition-all duration-300"
                  onClick={() => {
                    setDirection(index > currentTestimonial ? 1 : -1);
                    setCurrentTestimonial(index);
                    resetAutoAdvance();
                  }}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
}