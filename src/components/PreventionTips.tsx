import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Store, Tag, Users, Search, Shield, Bell, Heart } from 'lucide-react';

const PreventionTips = () => {
  const tips = [
    {
      icon: <Store size={24} />,
      title: "Buy from Trusted Sources",
      description: "Purchase food items from reputable stores and certified vendors with good hygiene standards.",
      color: "text-emerald-600"
    },
    {
      icon: <Tag size={24} />,
      title: "Check Labels Carefully",
      description: "Always read ingredient lists, expiry dates, and look for certification marks before buying.",
      color: "text-blue-600"
    },
    {
      icon: <Search size={24} />,
      title: "Perform Regular Home Tests",
      description: "Use simple home testing methods to verify the purity of common food items.",
      color: "text-purple-600"
    },
    {
      icon: <Users size={24} />,
      title: "Spread Awareness",
      description: "Share knowledge with family and friends about food safety and adulteration risks.",
      color: "text-orange-600"
    },
    {
      icon: <Shield size={24} />,
      title: "Report Suspicious Products",
      description: "Contact food safety authorities if you find adulterated or contaminated food products.",
      color: "text-red-600"
    },
    {
      icon: <Bell size={24} />,
      title: "Stay Informed",
      description: "Keep up with food safety news, recalls, and guidelines from health authorities.",
      color: "text-yellow-600"
    },
    {
      icon: <Heart size={24} />,
      title: "Choose Organic When Possible",
      description: "Opt for organic and naturally grown products to minimize exposure to harmful chemicals.",
      color: "text-green-600"
    },
    {
      icon: <CheckCircle size={24} />,
      title: "Trust Your Senses",
      description: "If something looks, smells, or tastes unusual, don't consume it. Trust your instincts.",
      color: "text-indigo-600"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-emerald-50 via-white to-blue-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <img 
          src="https://images.unsplash.com/photo-1505935428862-770b6f24f629?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2067&q=80" 
          alt="Fresh healthy food background"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Prevention & Awareness Tips
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-6">
            Follow these essential guidelines to protect yourself and your family from adulterated food. 
            Prevention is always better than cure.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-blue-500 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="max-w-5xl mx-auto"
        >
          <div className="grid md:grid-cols-2 gap-6">
            {tips.map((tip, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.02, 
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)" 
                }}
                className="group"
              >
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:border-emerald-200 transition-all duration-300 h-full">
                  {/* Icon and Checkmark */}
                  <div className="flex items-start space-x-4 mb-4">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`flex-shrink-0 p-3 rounded-xl bg-gray-50 group-hover:bg-emerald-50 transition-colors duration-300`}
                    >
                      <div className={tip.color}>
                        {tip.icon}
                      </div>
                    </motion.div>
                    
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="flex-shrink-0 text-emerald-500 mt-2"
                    >
                      <CheckCircle size={20} />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-emerald-700 transition-colors duration-300">
                    {tip.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {tip.description}
                  </p>

                  {/* Progress indicator */}
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                    className="mt-4 h-1 bg-gradient-to-r from-emerald-400 to-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Action Call-to-Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-emerald-500 to-blue-500 p-8 rounded-3xl shadow-2xl max-w-4xl mx-auto text-white">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="space-y-4"
            >
              <h3 className="text-2xl font-bold">Take Action Today!</h3>
              <p className="text-emerald-100 text-lg leading-relaxed">
                Start implementing these prevention tips in your daily life. Share this knowledge with others 
                and help create a safer food environment for everyone in your community.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mt-6">
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  className="bg-white text-emerald-600 px-4 py-2 rounded-full font-semibold shadow-md"
                >
                  #FoodSafety
                </motion.span>
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  className="bg-white text-blue-600 px-4 py-2 rounded-full font-semibold shadow-md"
                >
                  #PureFood
                </motion.span>
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  className="bg-white text-purple-600 px-4 py-2 rounded-full font-semibold shadow-md"
                >
                  #HealthyLife
                </motion.span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PreventionTips;