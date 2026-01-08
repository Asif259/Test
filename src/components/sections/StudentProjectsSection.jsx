import React from "react";
import { motion } from "framer-motion";
import WebPImage from "../ui/WebPImage";
import project1WebP from "../../assets/webp/project1.webp";
import project1 from "../../assets/project1.png";
import project2WebP from "../../assets/webp/project2.webp";
import project2 from "../../assets/project2.png";
import project3WebP from "../../assets/webp/project3.webp";
import project3 from "../../assets/project3.png";
import project4WebP from "../../assets/webp/project4.webp";
import project4 from "../../assets/project4.png";
import project5WebP from "../../assets/webp/project5.webp";
import project5 from "../../assets/project5.png";
import project6WebP from "../../assets/webp/project6.webp";
import project6 from "../../assets/project6.png";
import studentImage1WebP from "../../assets/webp/student/student1.webp";
import studentImage1 from "../../assets/student/student1.png";
import studentImage2WebP from "../../assets/webp/student/student2.webp";
import studentImage2 from "../../assets/student/student2.png";
import studentImage3WebP from "../../assets/webp/student/student3.webp";
import studentImage3 from "../../assets/student/student3.png";
import studentImage4WebP from "../../assets/webp/student/student4.webp";
import studentImage4 from "../../assets/student/student4.png";
import studentImage5WebP from "../../assets/webp/student/student5.webp";
import studentImage5 from "../../assets/student/student5.png";
import studentImage6WebP from "../../assets/webp/student/student6.webp";
import studentImage6 from "../../assets/student/student6.png";

export default function StudentProjectsSection() {
  const projects = [
    {
      id: 1,
      studentName: "Hanikar Riyad",
      grade: "Grade 1",
      project: "Solar System",
      category: "Animation Development",
      image: studentImage1,
      projectImage: project1,
    },
    {
      id: 2,
      studentName: "Mohammad Jamik Nawaraj",
      grade: "Grade 5",
      project: "Color Game",
      category: "Scratch",
      image: studentImage2,
      projectImage: project2,
    },
    {
      id: 3,
      studentName: "Abdullah Al Saud",
      grade: "Grade 7",
      project: "Life Cycle of a Butterfly",
      category: "Animation",
      image: studentImage3,
      projectImage: project3,
    },
    {
      id: 4,
      studentName: "Mahtabin Mutasir",
      grade: "Grade 11",
      project: "Rock, Paper, Scissors",
      category: "Python",
      image: studentImage4,
      projectImage: project4,
    },
    {
      id: 5,
      studentName: "Nasima Akter",
      grade: "Grade 9",
      project: "My Dreams",
      category: "Web Development",
      image: studentImage5,
      projectImage: project5,
    },
    {
      id: 6,
      studentName: "Marina Sanskova",
      grade: "Grade 11",
      project: "Registration Form",
      category: "Python",
      image: studentImage6,
      projectImage: project6,
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/20 relative overflow-hidden">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-nunito"
          >
            <span className="text-brand-secondary">See What Our</span> Students
            Have <span className="text-brand-primary">Created</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all duration-500"
            >
              {/* Project Image */}
              <div className="relative h-48 bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10">
                {project.projectImage === project1 ? (
                  <WebPImage webpSrc={project1WebP} fallbackSrc={project1} alt={project.project} className="w-full h-full object-cover" />
                ) : project.projectImage === project2 ? (
                  <WebPImage webpSrc={project2WebP} fallbackSrc={project2} alt={project.project} className="w-full h-full object-cover" />
                ) : project.projectImage === project3 ? (
                  <WebPImage webpSrc={project3WebP} fallbackSrc={project3} alt={project.project} className="w-full h-full object-cover" />
                ) : project.projectImage === project4 ? (
                  <WebPImage webpSrc={project4WebP} fallbackSrc={project4} alt={project.project} className="w-full h-full object-cover" />
                ) : project.projectImage === project5 ? (
                  <WebPImage webpSrc={project5WebP} fallbackSrc={project5} alt={project.project} className="w-full h-full object-cover" />
                ) : project.projectImage === project6 ? (
                  <WebPImage webpSrc={project6WebP} fallbackSrc={project6} alt={project.project} className="w-full h-full object-cover" />
                ) : (
                  <img src={project.projectImage || "/placeholder.svg"} alt={project.project} className="w-full h-full object-cover" />
                )}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-brand-secondary">
                  {project.grade}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  {project.image === studentImage1 ? (
                    <WebPImage webpSrc={studentImage1WebP} fallbackSrc={studentImage1} alt={project.studentName} className="w-12 h-12 rounded-full object-cover border-2 border-brand-primary" />
                  ) : project.image === studentImage2 ? (
                    <WebPImage webpSrc={studentImage2WebP} fallbackSrc={studentImage2} alt={project.studentName} className="w-12 h-12 rounded-full object-cover border-2 border-brand-primary" />
                  ) : project.image === studentImage3 ? (
                    <WebPImage webpSrc={studentImage3WebP} fallbackSrc={studentImage3} alt={project.studentName} className="w-12 h-12 rounded-full object-cover border-2 border-brand-primary" />
                  ) : project.image === studentImage4 ? (
                    <WebPImage webpSrc={studentImage4WebP} fallbackSrc={studentImage4} alt={project.studentName} className="w-12 h-12 rounded-full object-cover border-2 border-brand-primary" />
                  ) : project.image === studentImage5 ? (
                    <WebPImage webpSrc={studentImage5WebP} fallbackSrc={studentImage5} alt={project.studentName} className="w-12 h-12 rounded-full object-cover border-2 border-brand-primary" />
                  ) : project.image === studentImage6 ? (
                    <WebPImage webpSrc={studentImage6WebP} fallbackSrc={studentImage6} alt={project.studentName} className="w-12 h-12 rounded-full object-cover border-2 border-brand-primary" />
                  ) : (
                    <img src={project.image || "/placeholder.svg"} alt={project.studentName} className="w-12 h-12 rounded-full object-cover border-2 border-brand-primary" />
                  )}
                  <div>
                    <div className="font-bold text-gray-900 font-nunito text-base">
                      {project.studentName}
                    </div>
                    <p className="text-[clamp(0.875rem,1vw,1rem)] text-gray-600">
                      {project.category}
                    </p>
                  </div>
                </div>

                <h4 className="text-[clamp(1.25rem,2vw,1.75rem)] font-bold text-gray-900 mb-3 font-nunito">
                  {project.project}{" "}
                  <span className="text-brand-secondary">ℹ️</span>
                </h4>

                <button className="w-full bg-primary text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-md font-nunito text-[clamp(0.875rem,1vw,1rem)]">
                  View Project
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12 space-y-4"
        >
          <button className="bg-white border-2 border-primary text-primary hover:bg-primary/80 hover:text-white font-bold px-8 py-3 rounded-xl transition-all duration-300 mr-4 font-nunito text-[clamp(0.875rem,1vw,1rem)]">
            View More Student Projects
          </button>
          <button className="bg-primary hover:bg-primary/80 text-white font-bold px-8 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-md font-nunito">
            Try a free lesson
          </button>
        </motion.div>
      </div>
    </section>
  );
}
