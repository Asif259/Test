import WebPImage from "../ui/WebPImage";
import studentsCertificateWebP from "../../assets/webp/studentsCertificate.webp";
import studentsCertificate from "../../assets/studentsCertificate.png";
import {
  Award,
  Download,
  Share2,
  Sparkles,
  Trophy,
  ChevronRight,
  BadgeCheck,
  ShieldCheck,
  Star,
  BookOpen,
  Users,
  Globe,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";

export default function CertificationsSection() {
  const certifications = [
    {
      name: "Young Scratch Developer",
      level: "Beginner",
      icon: <Sparkles className="w-6 h-6" />,
      color: "from-blue-400 to-cyan-400"
    },
    {
      name: "Python Programmer",
      level: "Intermediate",
      icon: <Zap className="w-6 h-6" />,
      color: "from-green-400 to-emerald-500"
    },
    {
      name: "Web Developer",
      level: "Intermediate",
      icon: <Globe className="w-6 h-6" />,
      color: "from-purple-400 to-pink-500"
    },
    {
      name: "Code Oracle",
      level: "Expert",
      icon: <Award className="w-6 h-6" />,
      color: "from-yellow-400 to-amber-500"
    },
  ];

  const features = [
    {
      icon: ShieldCheck,
      title: "STEM.org Accredited",
      description: "Industry-recognized certifications that stand out",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-100"
    },
    {
      icon: Sparkles,
      title: "Digital Badges",
      description: "Shareable achievements for portfolios & resumes",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-100"
    },
    {
      icon: Download,
      title: "Instant Download",
      description: "High-quality PDF certificates ready to print",
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-100"
    },
    {
      icon: Share2,
      title: "Social Sharing",
      description: "Showcase achievements on social platforms",
      color: "text-pink-600",
      bgColor: "bg-pink-50",
      borderColor: "border-pink-100"
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-gray-50 via-white to-blue-50/20">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6"
          >
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary">STEM.org Accredited</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
              Earn Industry-Recognized
            </span>
            <br />
            <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Coding Certifications
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Validate your skills with certifications that open doors to competitions, internships, and future careers.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-16 lg:mb-20">
          {/* Left Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <WebPImage
                webpSrc={studentsCertificateWebP}
                fallbackSrc={studentsCertificate}
                alt="Students proudly displaying their coding certificates"
                className="w-full h-auto object-contain transform hover:scale-105 transition-transform duration-700"
                width="1024"
                height="1024"
                sizes="100vw"
              />

              {/* Floating Elements */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
                className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl shadow-xl flex items-center justify-center"
              >
                <Trophy className="w-8 h-8 text-white" />
              </motion.div>

              <motion.div
                initial={{ scale: 0, rotate: 180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7, type: "spring", stiffness: 100 }}
                className="absolute -bottom-4 -left-4 w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-xl flex items-center justify-center"
              >
                <BadgeCheck className="w-6 h-6 text-white" />
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column - Certifications List */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                <BookOpen className="w-6 h-6 text-primary" />
                Certification Pathway
              </h2>

              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    whileHover={{ scale: 1.02, x: 5 }}
                    className="group bg-white rounded-2xl p-5 border border-gray-200 shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${cert.color} flex items-center justify-center text-white`}>
                        {cert.icon}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-gray-900 text-lg">{cert.name}</h4>
                          <span className={`text-xs font-semibold px-3 py-1 rounded-full ${cert.level === 'Beginner' ? 'bg-blue-100 text-blue-600' :
                              cert.level === 'Intermediate' ? 'bg-green-100 text-green-600' :
                                cert.level === 'Advanced' ? 'bg-orange-100 text-orange-600' :
                                  'bg-yellow-100 text-yellow-600'
                            }`}>
                            {cert.level}
                          </span>
                        </div>

                        <div className="flex items-center gap-4 mt-2">
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                            ))}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <Users className="w-4 h-4" />
                            <span>2,500+ students certified</span>
                          </div>
                        </div>
                      </div>

                      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features Section - Below Image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Our Certifications <span className="text-primary">Stand Out</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              More than just a certificate - it's a gateway to opportunities and recognition.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                whileHover={{ y: -8 }}
                className={`${feature.bgColor} ${feature.borderColor} rounded-2xl p-6 border-2 shadow-sm hover:shadow-xl transition-all duration-300`}
              >
                <div className={`w-12 h-12 rounded-xl ${feature.bgColor} flex items-center justify-center mb-4`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h4 className="font-bold text-gray-900 text-lg mb-2">{feature.title}</h4>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-primary/10 to-accent-success/10 rounded-3xl p-8 lg:p-12 border border-primary/20">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Ready to Earn Your First Certification?
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of students who have transformed their coding journey with industry-recognized credentials.
            </p>

            <button className="group bg-gradient-to-r from-primary to-primary-dark text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
              <span className="flex items-center justify-center gap-3">
                <span>Start Your Certification Journey</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>

            <div className="flex items-center justify-center gap-6 mt-8 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>10,000+ Certified Students</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span>4.9/5 Average Rating</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}