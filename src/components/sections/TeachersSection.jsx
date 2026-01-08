import { useNavigate } from "react-router-dom";
import { CheckCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import WebPImage from "../ui/WebPImage";
import teachersImageWebP from "../../assets/webp/teachers.webp";
import teachersImage from "../../assets/teachers.png";

export default function TeachersSection() {
  const navigate = useNavigate();

  const features = [
    "Expert instructors with real-world coding experience",
    "Personalized attention and feedback for every student",
    "Engaging, project-based curriculum designed for kids",
    "Supportive learning environment that fosters creativity",
  ];

  return (
    <section className="section-modern">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-full lg:w-1/2"
          >
            <div className="relative">
              <WebPImage
                webpSrc={teachersImageWebP}
                fallbackSrc={teachersImage}
                alt="Our experienced teachers"
                className="w-full h-auto rounded-3xl shadow-xl"
                width="655"
                height="655"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary/20 to-primary-light/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-purple-400/15 to-pink-400/15 rounded-full blur-xl"></div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="w-full lg:w-1/2 space-y-8"
          >
            <div>
              <span className="section-badge">👨‍🏫 Expert Teachers</span>
              <h2 className="section-title mt-4">
                Learn from{" "}
                <span className="section-title-highlight">Experienced</span>{" "}
                Teachers
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mt-4">
                Our hand-picked tutors ensure the best learning experience for your child with personalized attention and real-world expertise.
              </p>
            </div>

            <div className="space-y-4">
              {features.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="feature-check"
                >
                  <div className="feature-check-icon">
                    <CheckCircle className="h-3.5 w-3.5" />
                  </div>
                  <span className="feature-check-text font-medium">{item}</span>
                </motion.div>
              ))}
            </div>

            <button
              className="btn-brand"
              onClick={() => navigate("/register")}
            >
              Meet Our Teachers
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
