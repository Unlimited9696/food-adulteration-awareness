import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Heart, Atom as Stomach, Brain, Eye, Shield, Activity, Zap } from 'lucide-react';

const HealthRisks = () => {
  const risks = [
    {
      icon: <Stomach size={44} />,
      title: "Digestive Problems",
      description: "Stomach pain, nausea, diarrhea, and food poisoning from contaminated food products.",
      color: "from-red-500 to-rose-600",
      bgColor: "from-red-50 to-rose-50",
      severity: "High",
      timeframe: "Immediate"
    },
    {
      icon: <Heart size={44} />,
      title: "Cardiovascular Issues",
      description: "Artificial colors and preservatives can lead to heart problems and blood pressure issues.",
      color: "from-orange-500 to-red-600",
      bgColor: "from-orange-50 to-red-50",
      severity: "High",
      timeframe: "Long-term"
    },
    {
      icon: <Brain size={44} />,
      title: "Neurological Damage",
      description: "Heavy metals and toxic chemicals can cause memory loss and nervous system damage.",
      color: "from-violet-500 to-purple-600",
      bgColor: "from-violet-50 to-purple-50",
      severity: "Critical",
      timeframe: "Long-term"
    },
    {
      icon: <Eye size={44} />,
      title: "Vision Problems",
      description: "Methanol in adulterated alcohol and chemicals in food can cause serious eye damage.",
      color: "from-cyan-500 to-blue-600",
      bgColor: "from-cyan-50 to-blue-50",
      severity: "Critical",
      timeframe: "Immediate"
    },
    {
      icon: <Zap size={44} />,
      title: "Allergic Reactions",
      description: "Artificial additives can trigger severe allergic reactions and skin problems.",
      color: "from-amber-500 to-orange-600",
      bgColor: "from-amber-50 to-orange-50",
      severity: "Medium",
      timeframe: "Immediate"
    },
    {
      icon: <Activity size={44} />,
      title: "Immunity Weakness",
      description: "Long-term consumption of adulterated food weakens immune system defense.",
      color: "from-teal-500 to-emerald-600",
      bgColor: "from-teal-50 to-emerald-50",
      severity: "Medium",
      timeframe: "Long-term"
    }
  ];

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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8 }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-8">
        <img 
          src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80" 
          alt="Medical and health background"
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Serious Health Risks & Consequences
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-6">
            Understanding the serious health consequences of consuming adulterated food products. 
            Protect yourself and your family by staying informed.
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-8xl mx-auto"
        >
          {risks.map((risk, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -15, 
                scale: 1.05,
                boxShadow: "0 25px 50px rgba(0,0,0,0.15)"
              }}
              className="group"
            >
              <div className={`bg-gradient-to-br ${risk.bgColor} p-6 rounded-3xl shadow-xl border-2 border-white/60 hover:shadow-2xl transition-all duration-300 h-full relative overflow-hidden`}>
                {/* Severity Badge */}
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${
                  risk.severity === 'Critical' ? 'bg-red-600 text-white' :
                  risk.severity === 'High' ? 'bg-orange-500 text-white' :
                  'bg-yellow-500 text-gray-900'
                }`}>
                  {risk.severity}
                </div>

                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 8 }}
                  className={`inline-flex p-4 bg-gradient-to-r ${risk.color} text-white rounded-2xl mb-6 shadow-xl`}
                >
                  {risk.icon}
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-red-700 transition-colors duration-300">
                  {risk.title}
                </h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {risk.description}
                </p>

                {/* Timeframe and Warning */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Onset Time:</span>
                    <span className="font-semibold text-gray-800">{risk.timeframe}</span>
                  </div>
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="inline-flex items-center text-red-600 text-sm font-semibold bg-red-100 px-3 py-1 rounded-full"
                  >
                    <AlertTriangle size={14} className="mr-1" />
                    Health Alert
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Statistics Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20"
        >
          <div className="bg-white p-10 rounded-3xl shadow-2xl max-w-6xl mx-auto border border-gray-200">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Global Impact Statistics</h3>
              <p className="text-gray-600">Real data showing the scale of food adulteration worldwide</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="space-y-2">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", duration: 1, delay: 0.2 }}
                  className="text-5xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent"
                >
                  68%
                </motion.div>
                <p className="text-gray-700 font-semibold">Food samples found adulterated in studies</p>
                <p className="text-gray-500 text-sm">Based on WHO global food safety reports</p>
              </div>
              <div className="space-y-2">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", duration: 1, delay: 0.4 }}
                  className="text-5xl font-bold bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent"
                >
                  2.3M
                </motion.div>
                <p className="text-gray-700 font-semibold">People affected by foodborne illnesses annually</p>
                <p className="text-gray-500 text-sm">CDC estimates for developed countries</p>
              </div>
              <div className="space-y-2">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", duration: 1, delay: 0.6 }}
                  className="text-5xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent"
                >
                  90%
                </motion.div>
                <p className="text-gray-700 font-semibold">Cases preventable with proper awareness</p>
                <p className="text-gray-500 text-sm">Prevention studies show high success rates</p>
              </div>
            </div>
            
            {/* Call to Action */}
            <div className="mt-8 text-center">
              <div className="bg-gradient-to-r from-red-100 to-orange-100 p-6 rounded-2xl">
                <h4 className="text-lg font-bold text-gray-900 mb-2">Don't Become a Statistic</h4>
                <p className="text-gray-700">Learn the prevention methods below to protect yourself and your loved ones.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HealthRisks;