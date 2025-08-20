import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Users, Target, TrendingUp, Globe, CheckCircle } from 'lucide-react';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-white via-gray-50 to-emerald-50">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-6xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Understanding Food Adulteration
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-6">
              Food adulteration affects millions worldwide. Learn the facts, understand the risks, and protect your family.
            </p>
            <div className="w-32 h-1 bg-gradient-to-r from-emerald-500 via-yellow-500 to-orange-500 mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image Section */}
            <motion.div variants={itemVariants}>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-200 to-orange-200 rounded-3xl transform rotate-2 opacity-30"></div>
                <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                    alt="Food safety testing in laboratory"
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-xl font-bold mb-2">Professional Food Testing</h3>
                    <p className="text-gray-200 text-sm">Advanced laboratory methods ensure food safety standards</p>
                  </div>
                </div>
                
                {/* Statistics Cards */}
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-2xl text-center border border-red-200">
                    <AlertTriangle className="text-red-600 mx-auto mb-2" size={28} />
                    <p className="text-2xl font-bold text-red-800">68%</p>
                    <p className="text-xs font-semibold text-red-700">Food Samples Adulterated</p>
                  </div>
                  <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-4 rounded-2xl text-center border border-emerald-200">
                    <Users className="text-emerald-600 mx-auto mb-2" size={28} />
                    <p className="text-2xl font-bold text-emerald-800">2.3M</p>
                    <p className="text-xs font-semibold text-emerald-700">People Affected Annually</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Content Section */}
            <motion.div variants={itemVariants} className="space-y-8">
              {/* Main Info Cards */}
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl border-l-4 border-blue-500 shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-blue-500 rounded-xl">
                      <Target className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">What is Food Adulteration?</h3>
                      <p className="text-gray-700 leading-relaxed">
                        Food adulteration involves adding inferior, harmful, or unnecessary substances to food products. 
                        This includes mixing cheaper ingredients, adding artificial colors, or using harmful chemicals to enhance appearance or extend shelf life.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-red-50 to-pink-50 p-6 rounded-2xl border-l-4 border-red-500 shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-red-500 rounded-xl">
                      <AlertTriangle className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">Why is it Harmful?</h3>
                      <p className="text-gray-700 leading-relaxed">
                        Adulterated food poses serious health risks including food poisoning, digestive problems, allergic reactions, 
                        and long-term health issues. Some adulterants can be toxic and cause permanent damage to vital organs.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-emerald-50 to-green-50 p-6 rounded-2xl border-l-4 border-emerald-500 shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-emerald-500 rounded-xl">
                      <Globe className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h3>
                      <p className="text-gray-700 leading-relaxed">
                        We aim to educate consumers about food safety, provide simple testing methods that can be done at home, 
                        and raise awareness about the importance of choosing pure, unadulterated food products.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Key Benefits */}
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-2xl border border-yellow-200">
                <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <TrendingUp className="text-yellow-600" size={20} />
                  Why Choose Our Methods?
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 text-gray-700">
                    <CheckCircle size={16} className="text-green-600" />
                    <span className="text-sm">Simple home tests</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <CheckCircle size={16} className="text-green-600" />
                    <span className="text-sm">No special equipment</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <CheckCircle size={16} className="text-green-600" />
                    <span className="text-sm">Scientifically proven</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <CheckCircle size={16} className="text-green-600" />
                    <span className="text-sm">Expert recommended</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;