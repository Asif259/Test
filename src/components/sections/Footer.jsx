import { useRef } from "react";
import { motion } from "framer-motion";
import {
  Facebook,
  Youtube,
  Instagram,
  Linkedin,
  Twitter,
  ChevronRight,
} from "lucide-react";
import toast from "react-hot-toast";

export default function Footer() {
  const socialIconsRef = useRef([]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const columnVariants = {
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

  const socialIconVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
    hover: {
      scale: 1.1,
      transition: {
        duration: 0.2,
        ease: "easeOut",
      },
    },
  };

  const bottomVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
        delay: 0.3,
      },
    },
  };

  const buttonVariants = {
    initial: { scale: 1 },
    hover: {
      scale: 1.02,
      transition: {
        duration: 0.2,
        ease: "easeOut",
      },
    },
    tap: { scale: 0.98 },
  };

  const handleLinkClick = (e) => {
    e.preventDefault();
    toast.success("This link is disabled for the demo.");
  };

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className="footer"
    >
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          className="footer-content"
        >
          {/* Left Column - Contact & Engagement */}
          <motion.div
            variants={columnVariants}
            className="footer-left"
          >
            <div className="footer-section">
              <h4>FOLLOW CODINZY</h4>
              <div className="social-icons">
                {[
                  { Icon: Facebook, url: "https://www.facebook.com/codinzy.education", name: "Facebook" },
                  { Icon: Youtube, url: "https://www.youtube.com/@codinzy", name: "Youtube" },
                  { Icon: Instagram, url: "#", name: "Instagram" },
                  { Icon: Linkedin, url: "#", name: "LinkedIn" },
                  { Icon: Twitter, url: "#", name: "Twitter" },
                ].map(
                  (social, index) => {
                    return (
                      <motion.a
                        key={index}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        ref={(el) => (socialIconsRef.current[index] = el)}
                        className={`social-icon ${["facebook", "youtube", "instagram", "linkedin", "twitter"][
                          index
                        ]
                          }`}
                        variants={socialIconVariants}
                        whileHover="hover"
                        aria-label={`Follow us on ${social.name}`}
                      >
                        <social.Icon size={20} aria-hidden="true" />
                      </motion.a>
                    );
                  }
                )}
              </div>
            </div>

            <motion.div
              variants={columnVariants}
              className="footer-section"
            >
              <h4>GET IN TOUCH</h4>
              <div className="contact-info">
                <div className="contact-item">
                  <span className="contact-icon">📧</span>
                  <span>support@codinzy.com</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📱</span>
                  <span>+15312168595</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={columnVariants}
              className="footer-section"
            >
              <h4>INTERESTED IN OUR PROGRAMS?</h4>
              <motion.button
                variants={buttonVariants}
                initial="initial"
                whileHover="hover"
                whileTap="tap"
                className="btn-primary"
                onClick={() => toast.success("This feature is disabled for the demo.")}
              >
                <span className="flex items-center gap-2">
                  Book a FREE trial class <ChevronRight className="arrow-icon" size={10} />
                </span>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Middle Columns - Class Categories */}
          <motion.div
            variants={containerVariants}
            className="footer-middle"
          >
            {[
              {
                title: "ONLINE CLASSES FOR KIDS",
                links: [
                  "Online Coding Classes for Kids",
                  "Online Math Classes for Kids",
                  "Online English Classes for Kids",
                  "Online Science Classes for Kids",
                ],
              },
              {
                title: "CODING CLASSES FOR KIDS",
                links: [
                  "Scratch Classes for Kids",
                  "MIT App Inventor Classes for Kids",
                  "Web Development Classes for Kids",
                  "App Development Classes for Kids",
                  "Python Classes for Kids",
                  "Artificial Intelligence Classes for Kids",
                  "Deep Learning Classes for Kids",
                  "Generative AI Classes for Kids",
                ],
              },
              {
                title: "PREMIUM COURSES",
                links: [
                  "AI & Coding Master",
                  "AI & Coding Commander",
                  "AI & Coding Champ",
                ],
              },
            ].map((section, index) => (
              <motion.div
                key={index}
                variants={columnVariants}
                className="footer-section"
              >
                <h4>{section.title}</h4>
                <ul className="footer-links">
                  {section.links.map((link, linkIndex) => (
                    <motion.li
                      key={linkIndex}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{
                        opacity: 1,
                        x: 0,
                        transition: {
                          delay: 0.1 * linkIndex,
                          duration: 0.3,
                        },
                      }}
                      viewport={{ once: true }}
                    >
                      <a href="#!" onClick={(e) => e.preventDefault()}>{link}</a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Bottom Section - Legal & Copyright */}
        <motion.div
          variants={bottomVariants}
          className="footer-bottom"
        >
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>Copyright © 2025 Codinzy LLC, USA</p>
              <p>All Rights Reserved.</p>
              <p style={{ marginTop: '8px', fontSize: '11px', opacity: 0.85 }}>30 N Gould St, Suite R, Sheridan, WY, United States, Wyoming</p>
            </div>
            <div className="legal-links">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                onClick={handleLinkClick}
              >
                About Us
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                onClick={handleLinkClick}
              >
                Terms & Conditions
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                onClick={handleLinkClick}
              >
                Privacy Policy
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
}