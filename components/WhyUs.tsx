'use client'

import { motion } from 'framer-motion'
import { CheckCircledIcon, LockClosedIcon, RocketIcon, UpdateIcon } from '@radix-ui/react-icons'

const features = [
  {
    icon: CheckCircledIcon,
    title: "Reviews That Stick",
    description: "Our reviews are permanent. Unlike competitors where reviews mysteriously disappear after a few weeks, ours stay forever.",
    color: "bg-green-100 text-green-600"
  },
  {
    icon: LockClosedIcon,
    title: "Zero Detection",
    description: "Advanced techniques ensure complete anonymity. Our reviews are indistinguishable from organic ones.",
    color: "bg-blue-100 text-blue-600"
  },
  {
    icon: RocketIcon,
    title: "Lightning Fast Delivery",
    description: "Start seeing reviews within 24-48 hours. No delays, no excuses. We deliver on time, every time.",
    color: "bg-purple-100 text-purple-600"
  },
  {
    icon: UpdateIcon,
    title: "Never Get Banned",
    description: "Our proprietary methods guarantee your account stays safe. We've never had a single ban in 5+ years.",
    color: "bg-orange-100 text-orange-600"
  }
]

export default function WhyUs() {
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
            Why We're Better Than Competitors
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don't settle for reviews that vanish. Choose the premium service that actually delivers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="relative group"
            >
              <div className="h-full p-6 rounded-2xl border border-gray-200 bg-white hover:shadow-xl transition-all duration-300">
                <div className={`inline-flex p-3 rounded-xl ${feature.color} mb-4`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-trustpilot-dark mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Comparison section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-green-50 to-blue-50 border border-green-200"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-red-600 mb-4">❌ Other Services</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-gray-700">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Reviews drop after 1-2 weeks</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <span className="text-red-500 mt-1">•</span>
                  <span>High risk of detection and bans</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Slow delivery (5-7 days)</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Poor customer support</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-trustpilot-green mb-4">✓ Reviewy</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-gray-700">
                  <CheckCircledIcon className="text-trustpilot-green mt-1 flex-shrink-0" />
                  <span><strong>Permanent reviews</strong> - They never drop</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <CheckCircledIcon className="text-trustpilot-green mt-1 flex-shrink-0" />
                  <span><strong>100% undetectable</strong> - Zero ban risk</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <CheckCircledIcon className="text-trustpilot-green mt-1 flex-shrink-0" />
                  <span><strong>24-48 hour delivery</strong> - Lightning fast</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <CheckCircledIcon className="text-trustpilot-green mt-1 flex-shrink-0" />
                  <span><strong>24/7 support</strong> - We're always here</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

