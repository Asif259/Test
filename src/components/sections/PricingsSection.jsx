import { CheckCircle, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const PricingSection = () => {
  const navigate = useNavigate();
  const plans = [
    {
      name: "Plus",
      price: "6",
      originalPrice: "9",
      discount: "33% off",
      type: "Small group (4–5 students)",
      headerClass: "plus",
      features: [
        "Fun & engaging live group classes (60 minutes each)",
        "2 lessons per week — 8 fun & engaging classes per month",
        "Focused attention in every class",
      ],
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
      features: [
        "Personalized live group classes (60 minutes each)",
        "2 lessons per week — 8 fun & engaging classes per month",
        "Focused attention in every class",
        "Reschedule mutually with your class buddies",
      ],
    },
    {
      name: "Prime",
      price: "15",
      originalPrice: "20",
      discount: "25% off",
      type: "Private 1-on-1 tutoring",
      headerClass: "prime",
      features: [
        "1:1 personalized live classes (45 minutes each)",
        "2–3 lessons per week — flexible scheduling",
        "Personalized attention in every class",
        "Unlimited rescheduling at your convenience",
      ],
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
            <span className="section-badge">💰 Pricing Plans</span>
            <h2 className="section-title">
              3 Flexible Plans to Suit Your{" "}
              <span className="section-title-highlight">Child's Learning</span>
            </h2>
            <p className="section-subtitle">
              Choose the plan that best fits your schedule and learning style.
            </p>
          </motion.div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`pricing-card flex flex-col ${plan.popular ? 'ring-2 ring-primary' : ''}`}
            >
              {/* Header */}
              <div className={`pricing-card-header ${plan.headerClass} text-center`}>
                {plan.popular && (
                  <span className="inline-block bg-primary text-white text-xs font-bold px-3 py-1 rounded-full mb-2">
                    Most Popular
                  </span>
                )}
                <h3 className="text-2xl font-bold text-slate-800 font-nunito">
                  {plan.name}
                </h3>
                <p className="text-sm text-slate-600 mt-1">{plan.type}</p>
              </div>

              {/* Body */}
              <div className="pricing-card-body flex-1 flex flex-col">
                {/* CTA Button */}
                <button
                  className="btn-brand-outline w-full mb-6"
                  onClick={() => navigate("/register")}
                >
                  Try a free lesson
                </button>

                {/* Features */}
                <ul className="space-y-4 flex-1">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="feature-check">
                      <div className="feature-check-icon">
                        <CheckCircle className="h-3.5 w-3.5" />
                      </div>
                      <span className="feature-check-text">{feature}</span>
                    </li>
                  ))}
                  {plan.restriction && (
                    <li className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-100 flex items-center justify-center">
                        <X className="h-3.5 w-3.5 text-red-500" />
                      </div>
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
  );
};

export default PricingSection;
