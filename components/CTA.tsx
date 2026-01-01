'use client'

import { motion } from 'framer-motion'
import { Button } from './ui/button'
import { RocketIcon } from '@radix-ui/react-icons'
import { getTelegramLink } from '@/lib/constants'

export default function CTA() {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-r from-trustpilot-green to-green-600">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl mb-6">
            Ready to Boost Your Reputation?
          </h2>
          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of businesses already using Reviewy to build trust and increase sales. Get started today with our risk-free guarantee.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="xl" 
              variant="outline" 
              className="w-full sm:w-auto bg-white text-trustpilot-green hover:bg-gray-50 border-0"
              onClick={() => window.open(getTelegramLink(), '_blank')}
            >
              <RocketIcon className="mr-2 h-5 w-5" />
              Get Started Now
            </Button>
            <Button 
              size="xl" 
              variant="ghost" 
              className="w-full sm:w-auto text-white border-2 border-white hover:bg-white/10"
              onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Pricing Calculator
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-white mb-2">10K+</div>
              <div className="text-white/80 text-sm">Happy Clients</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-white mb-2">99.9%</div>
              <div className="text-white/80 text-sm">Stick Rate</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-white mb-2">24-48h</div>
              <div className="text-white/80 text-sm">Delivery Time</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-white mb-2">0</div>
              <div className="text-white/80 text-sm">Bans Ever</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

