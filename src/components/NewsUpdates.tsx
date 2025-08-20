import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, TrendingUp, AlertTriangle, Award, Globe } from 'lucide-react';

const NewsUpdates = () => {
  const news = [
    {
      id: 1,
      category: "Alert",
      title: "New Milk Adulteration Cases Reported in Major Cities",
      excerpt: "Health authorities have identified synthetic milk being sold in several metropolitan areas. Learn how to identify and avoid these dangerous products.",
      date: "2025-01-15",
      readTime: "3 min read",
      image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      color: "from-red-500 to-red-600",
      bgColor: "from-red-50 to-red-100",
      icon: <AlertTriangle size={20} />
    },
    {
      id: 2,
      category: "Research",
      title: "Study Reveals 73% Improvement in Food Safety Awareness",
      excerpt: "Latest research shows significant improvement in consumer awareness about food adulteration after educational campaigns and home testing programs.",
      date: "2025-01-12",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      color: "from-green-500 to-green-600",
      bgColor: "from-green-50 to-green-100",
      icon: <TrendingUp size={20} />
    },
    {
      id: 3,
      category: "Achievement",
      title: "Food Safety Initiative Wins National Recognition Award",
      excerpt: "Our community-based food safety education program has been recognized by the National Health Ministry for outstanding contribution to public health.",
      date: "2025-01-10",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      color: "from-yellow-500 to-yellow-600",
      bgColor: "from-yellow-50 to-yellow-100",
      icon: <Award size={20} />
    },
    {
      id: 4,
      category: "Global",
      title: "WHO Releases New Guidelines for Food Adulteration Detection",
      excerpt: "World Health Organization publishes comprehensive guidelines for detecting food adulteration using simple, accessible methods for developing countries.",
      date: "2025-01-08",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      color: "from-blue-500 to-blue-600",
      bgColor: "from-blue-50 to-blue-100",
      icon: <Globe size={20} />
    },
    {
      id: 5,
      category: "Technology",
      title: "New Mobile App Helps Identify Adulterated Spices",
      excerpt: "Innovative smartphone application uses AI and image recognition to help consumers identify common adulterants in spices and seasonings.",
      date: "2025-01-05",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      color: "from-purple-500 to-purple-600",
      bgColor: "from-purple-50 to-purple-100",
      icon: <TrendingUp size={20} />
    },
    {
      id: 6,
      category: "Education",
      title: "Schools Integrate Food Safety Education in Curriculum",
      excerpt: "Educational institutions across the country are now including food safety and adulteration awareness as part of their health education programs.",
      date: "2025-01-03",
      readTime: "3 min read",
      image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      color: "from-emerald-500 to-emerald-600",
      bgColor: "from-emerald-50 to-emerald-100",
      icon: <Award size={20} />
    }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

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
    <section className="py-20 bg-gradient-to-br from-white via-gray-50 to-emerald-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Latest News & Updates
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-6">
            Stay informed with the latest developments in food safety, research findings, 
            and important alerts from health authorities worldwide.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-blue-500 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
        >
          {news.map((article) => (
            <motion.article
              key={article.id}
              variants={itemVariants}
              whileHover={{ 
                y: -10, 
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
              }}
              className="group cursor-pointer"
            >
              <div className={`bg-gradient-to-br ${article.bgColor} rounded-3xl shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-300 overflow-hidden h-full`}>
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  
                  {/* Category Badge */}
                  <div className={`absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 bg-gradient-to-r ${article.color} text-white rounded-full text-sm font-semibold`}>
                    {article.icon}
                    {article.category}
                  </div>

                  {/* Date */}
                  <div className="absolute bottom-4 left-4 text-white text-sm flex items-center gap-2">
                    <Calendar size={14} />
                    {formatDate(article.date)}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-700 transition-colors duration-300 line-clamp-2">
                    {article.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                      <Clock size={14} />
                      {article.readTime}
                    </div>
                    
                    <motion.div
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-2 text-emerald-600 font-semibold text-sm group-hover:text-emerald-700"
                    >
                      Read More
                      <ArrowRight size={16} />
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Newsletter Subscription */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-emerald-500 to-blue-500 p-8 rounded-3xl max-w-4xl mx-auto text-white">
            <h3 className="text-2xl font-bold mb-4">Never Miss Important Updates</h3>
            <p className="text-emerald-100 mb-6 leading-relaxed">
              Subscribe to our newsletter and get the latest food safety alerts, research findings, 
              and educational content delivered directly to your inbox.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-emerald-600 px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Subscribe Now
              </motion.button>
            </div>
            
            <p className="text-emerald-200 text-sm mt-4">
              Join 50,000+ subscribers who trust us for reliable food safety information
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsUpdates;