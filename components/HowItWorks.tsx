'use client'

import { motion } from 'framer-motion'
import { Component1Icon, ClipboardIcon, CheckCircledIcon } from '@radix-ui/react-icons'

const steps = [
  {
    icon: Component1Icon,
    title: "Choose Your Package",
    description: "Select the number of reviews and type (normal or verified) using our calculator.",
    step: "01"
  },
  {
    icon: ClipboardIcon,
    title: "Provide Details",
    description: "Share your business link and any specific instructions for the reviews.",
    step: "02"
  },
  {
    icon: CheckCircledIcon,
    title: "Watch Reviews Roll In",
    description: "Sit back and relax as we deliver your permanent reviews within 24-48 hours.",
    step: "03"
  }
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-trustpilot-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Getting started is simple. Three easy steps to boost your reputation.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative"
              >
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-trustpilot-green to-transparent" />
                )}

                <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-trustpilot-green/50 transition-colors">
                  {/* Step number */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-trustpilot-green rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {step.step}
                  </div>

                  <div className="inline-flex p-4 rounded-xl bg-trustpilot-green/20 mb-6">
                    <step.icon className="h-8 w-8 text-trustpilot-green" />
                  </div>

                  <h3 className="text-xl font-semibold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

