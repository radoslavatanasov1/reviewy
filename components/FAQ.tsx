'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDownIcon } from '@radix-ui/react-icons'

const faqs = [
  {
    question: "Are these reviews really permanent?",
    answer: "Yes! Unlike other services where reviews drop after a few weeks, our reviews use advanced techniques that ensure they stay forever. We've been in business for 5+ years with a 99.9% stick rate."
  },
  {
    question: "Is there any risk of getting banned?",
    answer: "Zero risk. Our proprietary methods make our reviews completely indistinguishable from organic ones. We've never had a single client get banned in our 5+ years of operation."
  },
  {
    question: "How long does delivery take?",
    answer: "Most orders are completed within 24-48 hours. For larger orders (200+), it may take up to 72 hours to ensure maximum safety and authenticity."
  },
  {
    question: "What's the difference between normal and verified reviews?",
    answer: "Normal reviews are standard 5-star reviews from authentic-looking accounts. Verified reviews come with a 'Verified Purchase' badge, which adds extra credibility and trust."
  },
  {
    question: "Can I customize the review content?",
    answer: "Absolutely! You can provide specific instructions, keywords, or topics you'd like the reviews to mention. We'll ensure they sound natural and authentic."
  },
  {
    question: "Do you offer refunds?",
    answer: "Yes, we offer a 100% money-back guarantee. If any reviews drop within the first 30 days, we'll either replace them for free or provide a full refund."
  }
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-trustpilot-dark sm:text-4xl lg:text-5xl mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Got questions? We've got answers.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="mb-4"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left p-6 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-lg font-semibold text-trustpilot-dark">
                    {faq.question}
                  </h3>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDownIcon className="h-5 w-5 text-gray-600 flex-shrink-0" />
                  </motion.div>
                </div>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

