import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle, AlertCircle, Shield, Users } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      category: "General",
      icon: <HelpCircle size={20} />,
      color: "from-blue-500 to-blue-600",
      questions: [
        {
          question: "What exactly is food adulteration?",
          answer: "Food adulteration is the practice of adding inferior, harmful, or unnecessary substances to food products to increase quantity, enhance appearance, or reduce costs. This can include adding water to milk, chalk powder to flour, or artificial colors to spices."
        },
        {
          question: "How common is food adulteration?",
          answer: "Studies show that up to 68% of food samples tested globally show some form of adulteration. It's particularly common in developing countries where food safety regulations may be less stringent."
        },
        {
          question: "Can I trust packaged foods more than loose items?",
          answer: "Packaged foods from reputable brands are generally safer as they undergo quality checks. However, always check expiry dates, certifications, and buy from trusted retailers. Loose items require more careful inspection."
        }
      ]
    },
    {
      category: "Testing",
      icon: <Shield size={20} />,
      color: "from-green-500 to-green-600",
      questions: [
        {
          question: "Are home tests 100% accurate?",
          answer: "Home tests are useful for basic detection but aren't 100% accurate. They can identify common adulterants but may miss sophisticated adulteration. For serious concerns, professional laboratory testing is recommended."
        },
        {
          question: "What should I do if I find adulterated food?",
          answer: "Stop consuming immediately, preserve the sample as evidence, report to local food safety authorities, and seek medical attention if you experience any symptoms. Document everything with photos and receipts."
        },
        {
          question: "How often should I test my food?",
          answer: "Test whenever you're suspicious about quality, when trying new suppliers, or periodically for commonly used items like milk, oil, and spices. Trust your senses - unusual appearance, smell, or taste warrants testing."
        }
      ]
    },
    {
      category: "Health",
      icon: <AlertCircle size={20} />,
      color: "from-red-500 to-red-600",
      questions: [
        {
          question: "What are the immediate symptoms of consuming adulterated food?",
          answer: "Immediate symptoms can include nausea, vomiting, diarrhea, stomach pain, allergic reactions, and food poisoning. Severe cases may cause breathing difficulties or require emergency medical attention."
        },
        {
          question: "Can adulterated food cause long-term health problems?",
          answer: "Yes, regular consumption can lead to serious long-term issues including organ damage, cancer, neurological problems, immune system weakness, and developmental issues in children."
        },
        {
          question: "Are children more vulnerable to adulterated food?",
          answer: "Yes, children are more susceptible due to their developing immune systems, smaller body weight, and higher metabolic rates. They can experience more severe reactions to the same amount of adulterants."
        }
      ]
    },
    {
      category: "Legal",
      icon: <Users size={20} />,
      color: "from-purple-500 to-purple-600",
      questions: [
        {
          question: "What are my legal rights as a consumer?",
          answer: "You have the right to safe food, accurate labeling, fair pricing, and compensation for damages. You can file complaints with consumer courts and food safety authorities for violations."
        },
        {
          question: "How do I report food adulteration?",
          answer: "Contact your local food safety authority, consumer protection agency, or use government helplines. Provide evidence like samples, receipts, and documentation of any health effects."
        },
        {
          question: "What penalties do adulterators face?",
          answer: "Penalties vary by jurisdiction but can include heavy fines, imprisonment, license cancellation, and compensation to affected consumers. Repeat offenders face stricter punishments."
        }
      ]
    }
  ];

  const toggleFAQ = (categoryIndex: number, questionIndex: number) => {
    const index = categoryIndex * 1000 + questionIndex;
    setOpenIndex(openIndex === index ? null : index);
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
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-6">
            Get answers to common questions about food adulteration, testing methods, health risks, and your rights as a consumer.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {faqs.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="mb-12"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-3 bg-gradient-to-r ${category.color} text-white rounded-2xl`}>
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{category.category} Questions</h3>
              </div>

              {/* Questions */}
              <div className="space-y-4">
                {category.questions.map((faq, questionIndex) => {
                  const index = categoryIndex * 1000 + questionIndex;
                  const isOpen = openIndex === index;

                  return (
                    <motion.div
                      key={questionIndex}
                      whileHover={{ scale: 1.01 }}
                      className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
                    >
                      <button
                        onClick={() => toggleFAQ(categoryIndex, questionIndex)}
                        className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-300"
                      >
                        <span className="text-lg font-semibold text-gray-900 pr-4">
                          {faq.question}
                        </span>
                        <motion.div
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                          className={`flex-shrink-0 p-2 rounded-full bg-gradient-to-r ${category.color} text-white`}
                        >
                          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                        </motion.div>
                      </button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 pb-6">
                              <div className="border-t border-gray-200 pt-4">
                                <p className="text-gray-700 leading-relaxed">
                                  {faq.answer}
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-8 rounded-3xl max-w-4xl mx-auto text-white">
            <h3 className="text-2xl font-bold mb-4">Still Have Questions?</h3>
            <p className="text-blue-100 mb-6 leading-relaxed">
              Can't find the answer you're looking for? Our food safety experts are here to help. 
              Contact us directly for personalized guidance and support.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Contact Our Experts
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;