import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Share2, Eye, FileImage, AlertTriangle, Info } from 'lucide-react';

const InfographicsGallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const infographics = [
    {
      id: 1,
      title: "Common Food Adulterants",
      description: "Visual guide to identify common adulterants in everyday food items",
      category: "Educational",
      color: "from-blue-500 to-blue-600",
      bgColor: "from-blue-50 to-blue-100",
      placeholder: "🥛 MILK ADULTERATION\n\n• Water (most common)\n• Starch powder\n• Chalk powder\n• Detergent\n\nTEST: Drop milk in water\nPure milk settles slowly"
    },
    {
      id: 2,
      title: "Home Testing Methods",
      description: "Step-by-step guide for testing food purity at home",
      category: "How-To",
      color: "from-green-500 to-green-600",
      bgColor: "from-green-50 to-green-100",
      placeholder: "🧪 HOME TESTING GUIDE\n\n1. Collect sample\n2. Follow test procedure\n3. Observe results\n4. Compare with standards\n\nSAFETY: Wear gloves"
    },
    {
      id: 3,
      title: "Health Impact Chart",
      description: "Understanding the health effects of different adulterants",
      category: "Health",
      color: "from-red-500 to-red-600",
      bgColor: "from-red-50 to-red-100",
      placeholder: "⚠️ HEALTH IMPACTS\n\nImmediate:\n• Stomach pain\n• Nausea\n• Diarrhea\n\nLong-term:\n• Organ damage\n• Immunity issues"
    },
    {
      id: 4,
      title: "Prevention Checklist",
      description: "Your daily food safety checklist for healthy living",
      category: "Prevention",
      color: "from-emerald-500 to-emerald-600",
      bgColor: "from-emerald-50 to-emerald-100",
      placeholder: "✅ DAILY CHECKLIST\n\n□ Check expiry dates\n□ Buy from trusted sources\n□ Read labels carefully\n□ Test suspicious items\n□ Report violations"
    },
    {
      id: 5,
      title: "Regulatory Guidelines",
      description: "Know your rights and food safety regulations",
      category: "Legal",
      color: "from-purple-500 to-purple-600",
      bgColor: "from-purple-50 to-purple-100",
      placeholder: "⚖️ YOUR RIGHTS\n\n• Right to safe food\n• Right to information\n• Right to compensation\n• Right to file complaints\n\nContact: Food Safety Authority"
    },
    {
      id: 6,
      title: "Emergency Response",
      description: "What to do when you consume adulterated food",
      category: "Emergency",
      color: "from-orange-500 to-orange-600",
      bgColor: "from-orange-50 to-orange-100",
      placeholder: "🚨 EMERGENCY STEPS\n\n1. Stop consumption immediately\n2. Drink plenty of water\n3. Seek medical help if needed\n4. Report to authorities\n5. Preserve evidence"
    }
  ];

  const categories = ["All", "Educational", "How-To", "Health", "Prevention", "Legal", "Emergency"];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredInfographics = activeCategory === "All" 
    ? infographics 
    : infographics.filter(item => item.category === activeCategory);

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

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
      {/* Background Pattern - Layer 1 */}
      <div className="absolute inset-0 opacity-5">
        <img 
          src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
          alt="Fresh vegetables and healthy food background"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Background Pattern - Layer 2 */}
      <div className="absolute inset-0 opacity-3">
        <img 
          src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
          alt="Healthy food ingredients background"
          className="w-full h-full object-cover mix-blend-multiply"
        />
      </div>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-transparent to-emerald-50/60"></div>
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Awareness Gallery
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            Download and share these informative resources to spread awareness about food safety. 
            Education is the key to prevention.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-orange-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-emerald-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-emerald-50 border border-gray-200'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
        >
          {filteredInfographics.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              whileHover={{ 
                y: -10, 
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
              }}
              className="group cursor-pointer"
              onClick={() => setSelectedImage(item.id)}
            >
              <div className={`bg-gradient-to-br ${item.bgColor} p-6 rounded-3xl shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-300`}>
                {/* Mock Infographic Display */}
                <div className="bg-white rounded-2xl p-6 mb-4 min-h-[200px] flex items-center justify-center border-2 border-dashed border-gray-200 group-hover:border-emerald-300 transition-colors duration-300">
                  <div className="text-center">
                    <FileImage size={40} className="text-gray-400 mx-auto mb-3" />
                    <div className="text-xs text-gray-600 whitespace-pre-line font-mono leading-relaxed">
                      {item.placeholder}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`inline-block px-3 py-1 bg-gradient-to-r ${item.color} text-white text-xs rounded-full font-semibold`}>
                      {item.category}
                    </span>
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="text-gray-400 hover:text-emerald-500 transition-colors duration-300"
                    >
                      <Eye size={20} />
                    </motion.div>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-emerald-700 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-2 rounded-xl text-sm font-medium transition-colors duration-300 flex items-center justify-center gap-2"
                    >
                      <Download size={16} />
                      Download
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-xl text-sm font-medium transition-colors duration-300 flex items-center justify-center gap-2"
                    >
                      <Share2 size={16} />
                      Share
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 rounded-3xl max-w-4xl mx-auto text-white">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Info size={24} />
              <h3 className="text-xl font-bold">Free Educational Resources</h3>
            </div>
            <p className="text-blue-100 leading-relaxed">
              All infographics and educational materials are free to download and share. 
              Help us spread food safety awareness in your community by sharing these resources 
              with friends, family, and local organizations.
            </p>
            <div className="flex justify-center gap-4 mt-6">
              <span className="bg-white/20 px-4 py-2 rounded-full text-sm">Print Friendly</span>
              <span className="bg-white/20 px-4 py-2 rounded-full text-sm">High Quality</span>
              <span className="bg-white/20 px-4 py-2 rounded-full text-sm">Multiple Languages</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InfographicsGallery;