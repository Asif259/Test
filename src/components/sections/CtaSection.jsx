import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

export default function CtaSection() {
  return (
    <section className="cta-section">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="cta-card"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-yellow-300" />
            <span className="text-white/90 font-semibold">Limited Time Offer</span>
            <Sparkles className="w-6 h-6 text-yellow-300" />
          </div>

          <h2 className="cta-title">
            Ready to Start Your Child's Coding Journey?
          </h2>

          <p className="cta-subtitle">
            Join thousands of happy parents who've helped their kids discover the joy of coding.
            Book a free trial lesson today!
          </p>

          <button
            className="cta-btn-white"
            onClick={() => toast.success("Registration is disabled for this demo.")}
          >
            Book Free Trial
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}