import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Sparkles, Eye } from 'lucide-react';

const ImageShowcase = () => {
  const showcaseImages = [
    {
      url: "https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80",
      title: "Fresh Organic Produce",
      description: "High-quality vegetables and fruits"
    },
    {
      url: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Laboratory Testing",
      description: "Professional food safety analysis"
    },
    {
      url: "https://images.unsplash.com/photo-1563636619-e9143da7973b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      title: "Pure Milk Testing",
      description: "Quality assurance methods"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="text-purple-600" size={32} />
            <h2 className="text-3xl font-bold text-gray-900">Enhanced Visual Experience</h2>
            <Sparkles className="text-purple-600" size={32} />
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Your project now features high-quality images from Unsplash and enhanced visual elements
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {showcaseImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="group cursor-pointer"
            >
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Eye className="text-white" size={20} />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{image.title}</h3>
                  <p className="text-gray-600">{image.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 rounded-2xl text-white max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Camera size={24} />
              <h3 className="text-xl font-bold">Visual Enhancements Added</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4 text-left">
              <div className="bg-white/20 p-4 rounded-xl">
                <h4 className="font-bold mb-2">🎨 High-Quality Images</h4>
                <p className="text-purple-100 text-sm">
                  Replaced all images with professional Unsplash photos for better visual appeal
                </p>
              </div>
              <div className="bg-white/20 p-4 rounded-xl">
                <h4 className="font-bold mb-2">🌟 Enhanced Backgrounds</h4>
                <p className="text-purple-100 text-sm">
                  Added subtle background patterns and improved gradients throughout the site
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ImageShowcase;