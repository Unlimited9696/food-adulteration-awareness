import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Shield, AlertTriangle, Globe, Award, Heart, Target } from 'lucide-react';

const Statistics = () => {
  const stats = [
    {
      icon: <AlertTriangle size={32} />,
      number: "68%",
      label: "Food Samples Adulterated",
      description: "Global studies show alarming rates",
      color: "from-red-500 to-red-600",
      bgColor: "from-red-50 to-red-100"
    },
    {
      icon: <Users size={32} />,
      number: "2.3M",
      label: "People Affected Annually",
      description: "Foodborne illness cases worldwide",
      color: "from-orange-500 to-orange-600",
      bgColor: "from-orange-50 to-orange-100"
    },
    {
      icon: <Shield size={32} />,
      number: "90%",
      label: "Cases Preventable",
      description: "With proper awareness & testing",
      color: "from-emerald-500 to-emerald-600",
      bgColor: "from-emerald-50 to-emerald-100"
    },
    {
      icon: <Globe size={32} />,
      number: "150+",
      label: "Countries Affected",
      description: "Global food safety challenge",
      color: "from-blue-500 to-blue-600",
      bgColor: "from-blue-50 to-blue-100"
    },
    {
      icon: <TrendingUp size={32} />,
      number: "45%",
      label: "Increase in Awareness",
      description: "Through education programs",
      color: "from-green-500 to-green-600",
      bgColor: "from-green-50 to-green-100"
    },
    {
      icon: <Heart size={32} />,
      number: "100K+",
      label: "Lives Protected",
      description: "Through our initiatives",
      color: "from-pink-500 to-pink-600",
      bgColor: "from-pink-50 to-pink-100"
    }
  ];

  const impactMetrics = [
    {
      title: "Educational Reach",
      metrics: [
        { label: "People Educated", value: "500K+", growth: "+25%" },
        { label: "Schools Partnered", value: "1,200", growth: "+40%" },
        { label: "Communities Served", value: "850", growth: "+30%" }
      ]
    },
    {
      title: "Testing Impact",
      metrics: [
        { label: "Home Tests Conducted", value: "2.5M", growth: "+60%" },
        { label: "Adulterants Detected", value: "180K", growth: "+35%" },
        { label: "Health Issues Prevented", value: "95K", growth: "+45%" }
      ]
    },
    {
      title: "Global Influence",
      metrics: [
        { label: "Countries Reached", value: "45", growth: "+15%" },
        { label: "Languages Available", value: "12", growth: "+50%" },
        { label: "Partner Organizations", value: "200+", growth: "+80%" }
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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

  const countUpVariants = {
    hidden: { scale: 0 },
    visible: {
      scale: 1,
      transition: {
        type: "spring",
        duration: 1,
        delay: 0.5
      }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-emerald-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-emerald-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-blue-400 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-purple-400 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Impact Statistics
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-6">
            Real numbers showing the global impact of food adulteration and the effectiveness 
            of awareness and prevention programs.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-blue-400 mx-auto rounded-full"></div>
        </motion.div>

        {/* Main Statistics Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
              }}
              className="group"
            >
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/20 hover:border-emerald-400/50 transition-all duration-300">
                {/* Icon */}
                <motion.div
                  variants={countUpVariants}
                  className={`inline-flex p-4 bg-gradient-to-r ${stat.color} text-white rounded-2xl mb-6 shadow-xl group-hover:scale-110 transition-transform duration-300`}
                >
                  {stat.icon}
                </motion.div>

                {/* Number */}
                <motion.div
                  variants={countUpVariants}
                  className="text-4xl md:text-5xl font-bold text-white mb-2"
                >
                  {stat.number}
                </motion.div>

                {/* Label */}
                <h3 className="text-xl font-bold text-emerald-300 mb-2">
                  {stat.label}
                </h3>

                {/* Description */}
                <p className="text-gray-300 text-sm leading-relaxed">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Detailed Impact Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid lg:grid-cols-3 gap-8"
        >
          {impactMetrics.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-gradient-to-r from-emerald-400 to-blue-400 rounded-xl">
                  <Target size={20} />
                </div>
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.metrics.map((metric, metricIndex) => (
                  <motion.div
                    key={metricIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: categoryIndex * 0.1 + metricIndex * 0.1 }}
                    className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10"
                  >
                    <div>
                      <p className="text-gray-300 text-sm">{metric.label}</p>
                      <p className="text-2xl font-bold text-white">{metric.value}</p>
                    </div>
                    <div className="text-right">
                      <span className="inline-flex items-center gap-1 text-emerald-400 text-sm font-semibold">
                        <TrendingUp size={14} />
                        {metric.growth}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-emerald-500/20 to-blue-500/20 backdrop-blur-sm p-8 rounded-3xl border border-emerald-400/30 max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Award className="text-emerald-400" size={28} />
              <h3 className="text-2xl font-bold text-white">Join the Movement</h3>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              These statistics represent real lives protected and communities empowered. 
              Be part of the solution and help us reach even more people with life-saving food safety knowledge.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg transition-all duration-300"
              >
                Start Learning
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/30 px-8 py-3 rounded-full font-semibold transition-all duration-300"
              >
                Share with Others
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Statistics;