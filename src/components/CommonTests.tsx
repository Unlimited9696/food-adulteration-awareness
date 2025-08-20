import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Milk, Droplets, Flame, Snowflake, TestTube, Eye, Clock, CheckCircle } from 'lucide-react';

const CommonTests = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const tests = [
    {
      id: 1,
      title: "Milk Purity Test",
      icon: <Milk size={32} />,
      color: "from-blue-500 to-cyan-600",
      bgColor: "from-blue-50 to-cyan-50",
      description: "Check for water adulteration in milk",
      time: "2 minutes",
      difficulty: "Easy",
      image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      test: "Add a few drops of milk to a glass of water. Pure milk will settle slowly, while adulterated milk will dissolve quickly.",
      tip: "Pure milk forms a thin stream when poured, adulterated milk splashes.",
      materials: ["Fresh milk sample", "Glass of water", "Spoon"]
    },
    {
      id: 2,
      title: "Turmeric Purity Test",
      icon: <TestTube size={32} />,
      color: "from-yellow-500 to-amber-600",
      bgColor: "from-yellow-50 to-amber-50",
      description: "Detect chemical dyes in turmeric",
      time: "3 minutes",
      difficulty: "Easy",
      image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      test: "Mix turmeric powder with water and rub between wet fingers. If yellow color stains your fingers, it contains chemical dye.",
      tip: "Pure turmeric won't leave permanent stains on wet skin.",
      materials: ["Turmeric powder", "Water", "Clean hands"]
    },
    {
      id: 3,
      title: "Salt Purity Test",
      icon: <Droplets size={32} />,
      color: "from-slate-500 to-gray-600",
      bgColor: "from-slate-50 to-gray-50",
      description: "Identify chalk powder in salt",
      time: "5 minutes",
      difficulty: "Easy",
      image: "https://images.unsplash.com/photo-1518843875459-f738682238a6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      test: "Dissolve salt in a glass of water. If there's chalk powder, it will settle at the bottom as white residue.",
      tip: "Pure salt dissolves completely without any residue.",
      materials: ["Salt sample", "Clear glass", "Water", "Spoon"]
    },
    {
      id: 4,
      title: "Sugar Purity Test",
      icon: <Flame size={32} />,
      color: "from-rose-500 to-red-600",
      bgColor: "from-rose-50 to-red-50",
      description: "Check for plastic granules in sugar",
      time: "4 minutes",
      difficulty: "Medium",
      image: "https://images.unsplash.com/photo-1559181567-c3190ca9959b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      test: "Heat a spoonful of sugar in a pan. Pure sugar will melt and caramelize. Plastic granules will not melt and emit a bad smell.",
      tip: "Never consume sugar that doesn't melt properly when heated.",
      materials: ["Sugar sample", "Metal spoon", "Heat source", "Ventilation"]
    },
    {
      id: 5,
      title: "Oil Purity Test",
      icon: <Snowflake size={32} />,
      color: "from-emerald-500 to-teal-600",
      bgColor: "from-emerald-50 to-teal-50",
      description: "Test cooking oil quality",
      time: "2-3 hours",
      difficulty: "Easy",
      image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      test: "Put the oil in refrigerator for 2-3 hours. Pure oil will solidify uniformly, while adulterated oil will have separate layers.",
      tip: "Pure oils have consistent texture when cooled.",
      materials: ["Oil sample", "Small container", "Refrigerator"]
    },
    {
      id: 6,
      title: "Visual Inspection",
      icon: <Eye size={32} />,
      color: "from-violet-500 to-purple-600",
      bgColor: "from-violet-50 to-purple-50",
      description: "General visual checks for all foods",
      time: "1 minute",
      difficulty: "Easy",
      image: "https://images.unsplash.com/photo-1574484284002-952d92456975?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      test: "Check for unusual colors, textures, or odors. Look for expiry dates and proper packaging.",
      tip: "Trust your senses - unusual appearance often indicates adulteration.",
      materials: ["Good lighting", "Clean hands", "Magnifying glass (optional)"]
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

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Proven Home Testing Methods
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
            Learn these scientifically-backed tests to identify adulterated food items at home. No special equipment needed!
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-emerald-500 via-yellow-500 to-orange-500 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-8xl mx-auto"
        >
          {tests.map((test) => (
            <motion.div
              key={test.id}
              variants={cardVariants}
              whileHover={{ y: -15, scale: 1.03 }}
              onHoverStart={() => setHoveredCard(test.id)}
              onHoverEnd={() => setHoveredCard(null)}
              className="relative group cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-300 to-orange-300 rounded-3xl transform rotate-1 opacity-30 group-hover:rotate-2 transition-transform duration-300"></div>
              
              <div className={`relative bg-gradient-to-br ${test.bgColor} rounded-3xl shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-300 overflow-hidden`}>
                {/* Image Header */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={test.image} 
                    alt={test.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className={`absolute top-4 left-4 inline-flex p-3 bg-gradient-to-r ${test.color} text-white rounded-2xl shadow-lg`}>
                    {test.icon}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex justify-between items-center text-white text-sm">
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        <span>{test.time}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <CheckCircle size={14} />
                        <span>{test.difficulty}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  {/* Title and Description */}
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{test.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{test.description}</p>

                  {/* Materials Needed */}
                  <div className="bg-white/80 p-3 rounded-xl mb-4 backdrop-blur-sm">
                    <h4 className="font-semibold text-gray-900 mb-2 text-sm">Materials Needed:</h4>
                    <div className="flex flex-wrap gap-1">
                      {test.materials.map((material, idx) => (
                        <span key={idx} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-full">
                          {material}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Test Instructions */}
                  <div className="bg-white/90 p-4 rounded-2xl mb-4 backdrop-blur-sm border border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-2">How to Test:</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">{test.test}</p>
                  </div>

                  {/* Pro Tip */}
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ 
                      opacity: hoveredCard === test.id ? 1 : 0,
                      height: hoveredCard === test.id ? "auto" : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="bg-gradient-to-r from-emerald-100 to-green-100 border border-emerald-300 p-3 rounded-xl">
                      <p className="text-emerald-800 text-sm font-medium">
                        <span className="font-bold">💡 Pro Tip:</span> {test.tip}
                      </p>
                    </div>
                  </motion.div>

                  {/* Hover Effect Indicator */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: hoveredCard === test.id ? 1 : 0 }}
                    className="absolute -top-2 -right-2 bg-emerald-500 text-white rounded-full p-2 shadow-lg"
                  >
                    <TestTube size={16} />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <div className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 p-8 rounded-3xl max-w-5xl mx-auto text-white shadow-2xl">
            <h3 className="text-2xl font-bold mb-4 flex items-center justify-center gap-2">
              ⚠️ Important Safety Guidelines
            </h3>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm">
                <h4 className="font-bold mb-2">🔬 Testing Limitations</h4>
                <p className="text-red-100 text-sm">
                  These tests are for basic detection only. For serious concerns, consult food safety authorities.
                </p>
              </div>
              <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm">
                <h4 className="font-bold mb-2">🏥 Health First</h4>
                <p className="text-red-100 text-sm">
                  If you suspect food poisoning, seek immediate medical attention. Don't rely solely on home tests.
                </p>
              </div>
            </div>
            <p className="text-yellow-100 mt-4 text-center">
              These tests are for basic detection only. If you suspect serious adulteration, 
              <strong> consult food safety authorities or get professional testing done.</strong>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CommonTests;