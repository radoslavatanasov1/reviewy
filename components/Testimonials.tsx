'use client'

import { motion } from 'framer-motion'
import { StarFilledIcon } from '@radix-ui/react-icons'

const testimonials = [
  {
    name: "Sarah Johnson",
    business: "E-commerce Store Owner",
    image: "SJ",
    content: "Ordered 100 verified reviews and every single one stuck. My conversion rate increased by 45% within a month. Best investment ever!",
    rating: 5
  },
  {
    name: "Michael Chen",
    business: "SaaS Company CEO",
    image: "MC",
    content: "I was skeptical at first, but Reviewy delivered exactly what they promised. No drops, no bans, just pure results. Highly recommend!",
    rating: 5
  },
  {
    name: "Emma Davis",
    business: "Local Business Owner",
    image: "ED",
    content: "After trying 3 other services that failed, Reviewy was a breath of fresh air. Their reviews are truly permanent and look completely authentic.",
    rating: 5
  }
]

export default function Testimonials() {
  return (
    <section className="py-16 sm:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-trustpilot-dark sm:text-4xl lg:text-5xl mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of satisfied businesses who've boosted their reputation with Reviewy.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
            >
              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <StarFilledIcon key={i} className="h-5 w-5 text-trustpilot-green" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-trustpilot-green to-green-600 flex items-center justify-center text-white font-bold">
                  {testimonial.image}
                </div>
                <div>
                  <p className="font-semibold text-trustpilot-dark">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.business}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

