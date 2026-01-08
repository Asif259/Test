import { motion } from "framer-motion";

export default function WhyChooseCodinzySection() {
  const features = [
    {
      icon: "🤖",
      title: "AI-Powered Learning",
      description: "Personalized curriculum that adapts to your child's learning pace and style",
    },
    {
      icon: "👨‍🏫",
      title: "Expert Instructors",
      description: "Learn from industry professionals with years of coding and teaching experience",
    },
    {
      icon: "🏆",
      title: "STEM Certified",
      description: "All our courses are accredited by STEM.org for quality assurance",
    },
    {
      icon: "🎮",
      title: "Project-Based Learning",
      description: "Build real projects, games, and applications while learning core concepts",
    },
    {
      icon: "📱",
      title: "Interactive Platform",
      description: "Engaging, hands-on coding environment with instant feedback",
    },
    {
      icon: "🌟",
      title: "Progress Tracking",
      description: "Detailed analytics and progress reports for parents and students",
    },
  ];

  return (
    <section className="section-modern section-alt">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="section-header">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-badge">✨ Our Difference</span>
            <h2 className="section-title">
              Why Choose <span className="section-title-highlight">Codinzy</span>?
            </h2>
            <p className="section-subtitle">
              Our AI-powered platform provides personalized learning experiences
              that adapt to each student's pace and learning style.
            </p>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card-modern text-center"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="card-title">{feature.title}</h3>
              <p className="card-description">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
