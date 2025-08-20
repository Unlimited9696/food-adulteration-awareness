import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Heart, Mail, Phone, MapPin, ChevronUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    "Quick Links": [
      "Home",
      "About Food Adulteration",
      "Testing Methods",
      "Health Risks",
      "Prevention Tips",
      "Contact"
    ],
    "Resources": [
      "Download Infographics",
      "Educational Materials",
      "Food Safety Guidelines",
      "Emergency Contacts",
      "Report Violations",
      "FAQ"
    ],
    "Legal": [
      "Privacy Policy",
      "Terms of Service",
      "Cookie Policy",
      "Disclaimer",
      "Copyright Info",
      "Accessibility"
    ]
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-emerald-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="flex items-center gap-3">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="p-3 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl"
              >
                <Shield size={28} />
              </motion.div>
              <div>
                <h3 className="text-xl font-bold">Food Safety</h3>
                <p className="text-emerald-300 text-sm">Awareness Initiative</p>
              </div>
            </div>

            <p className="text-gray-300 leading-relaxed">
              Dedicated to educating communities about food adulteration risks and promoting 
              safer eating practices through awareness and simple testing methods.
            </p>

            <div className="flex items-center gap-2 text-emerald-300">
              <Heart size={16} />
              <span className="text-sm font-medium">Pure Food, Healthy Life</span>
            </div>
          </motion.div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([title, links], sectionIndex) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 + sectionIndex * 0.1 }}
              className="space-y-4"
            >
              <h4 className="text-lg font-bold text-white">{title}</h4>
              <ul className="space-y-2">
                {links.map((link, index) => (
                  <motion.li
                    key={index}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <button className="text-gray-300 hover:text-emerald-300 transition-colors duration-300 text-sm">
                      {link}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Contact Info Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 pt-8 border-t border-gray-700"
        >
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-center gap-3 text-gray-300">
              <Mail size={20} className="text-emerald-400" />
              <span>foodsafety@awareness.org</span>
            </div>
            <div className="flex items-center gap-3 text-gray-300">
              <Phone size={20} className="text-emerald-400" />
              <span>+1 (555) 123-FOOD</span>
            </div>
            <div className="flex items-center gap-3 text-gray-300">
              <MapPin size={20} className="text-emerald-400" />
              <span>Health Street, Safety City</span>
            </div>
          </div>
        </motion.div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-12 pt-8 border-t border-gray-700"
        >
          <div className="bg-gradient-to-r from-emerald-800/50 to-green-800/50 p-6 rounded-2xl backdrop-blur-sm">
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-white mb-2">Stay Informed</h3>
              <p className="text-gray-300">
                Subscribe to our newsletter for the latest food safety tips and updates
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors duration-300"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-900/80 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © 2025 Food Adulteration Awareness Initiative. All rights reserved.
              </p>
              <p className="text-emerald-300 text-sm font-medium mt-1">
                🌱 Pure Food, Healthy Life – Together We Can Make a Difference
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              onClick={scrollToTop}
              className="bg-emerald-500 hover:bg-emerald-600 text-white p-3 rounded-full shadow-lg transition-all duration-300"
              aria-label="Scroll to top"
            >
              <ChevronUp size={20} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;