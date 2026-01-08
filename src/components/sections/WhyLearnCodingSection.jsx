import { Code, Brain, Rocket, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function WhyLearnCodingSection() {
  const reasons = [
    {
      icon: Code,
      title: "Problem Solving",
      description: "Coding teaches kids to break down complex problems into manageable steps.",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Brain,
      title: "Logical Thinking",
      description: "Enhances logical reasoning and structured thinking capabilities.",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: Rocket,
      title: "Creativity",
      description: "Empowers children to bring their ideas to life through digital creation.",
      color: "from-pink-500 to-pink-600",
    },
    {
      icon: Users,
      title: "Future Skills",
      description: "Prepares students for a digital future with essential tech skills.",
      color: "from-emerald-500 to-emerald-600",
    },
  ];

  return (
    <section className="section-modern">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="section-header">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-badge">🎯 Why Coding?</span>
            <h2 className="section-title">
              Why Should Children{" "}
              <span className="section-title-highlight">Learn Coding</span>?
            </h2>
            <p className="section-subtitle">
              Coding isn't just about programming—it's about developing essential life skills for the future.
            </p>
          </motion.div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card-modern text-center"
            >
              <div className={`card-icon mx-auto bg-gradient-to-br ${reason.color}`}>
                <reason.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="card-title">{reason.title}</h3>
              <p className="card-description">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
