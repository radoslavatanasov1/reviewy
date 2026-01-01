'use client'

import { motion } from 'framer-motion'
import { Button } from './ui/button'
import { StarFilledIcon, CheckCircledIcon, LockClosedIcon, RocketIcon } from '@radix-ui/react-icons'
import { getTelegramLink } from '@/lib/constants'

export default function Hero() {
  const stars = [1, 2, 3, 4, 5]

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-green-50 to-white py-16 sm:py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-800"
          >
            <LockClosedIcon className="h-4 w-4" />
            <span>100% Undetectable & Secure</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6 text-4xl font-bold tracking-tight text-trustpilot-dark sm:text-5xl lg:text-6xl"
          >
            Premium Reviews That
            <span className="block text-trustpilot-green">Actually Stick</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8 text-lg text-gray-600 sm:text-xl"
          >
            Get authentic-looking reviews that never drop. No detection, no bans, no worries.
            Build your reputation with confidence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-12 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button 
              size="xl" 
              className="w-full sm:w-auto"
              onClick={() => window.open(getTelegramLink(), '_blank')}
            >
              <RocketIcon className="mr-2 h-5 w-5" />
              Get Started Now
            </Button>
            <Button 
              size="xl" 
              variant="outline" 
              className="w-full sm:w-auto"
              onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Pricing
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="flex items-center gap-1">
              {stars.map((star) => (
                <StarFilledIcon key={star} className="h-6 w-6 text-trustpilot-green" />
              ))}
            </div>
            <p className="text-sm text-gray-600">Trusted by 10,000+ businesses worldwide</p>
          </motion.div>
        </div>
      </div>

      {/* Decorative background elements */}
      <div className="absolute left-1/2 top-0 -z-10 -translate-x-1/2 blur-3xl xl:-top-6" aria-hidden="true">
        <div
          className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-green-200 to-green-400 opacity-30"
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
        />
      </div>
    </section>
  )
}

