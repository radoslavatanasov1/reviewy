'use client'

import { motion } from 'framer-motion'
import { Button } from './ui/button'
import { StarFilledIcon } from '@radix-ui/react-icons'
import { getTelegramLink } from '@/lib/constants'

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <StarFilledIcon className="h-8 w-8 text-trustpilot-green" />
              <span className="text-2xl font-bold text-trustpilot-dark">Reviewy</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#pricing" className="text-sm font-medium text-gray-700 hover:text-trustpilot-green transition-colors">
              Pricing
            </a>
            <a href="#features" className="text-sm font-medium text-gray-700 hover:text-trustpilot-green transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="text-sm font-medium text-gray-700 hover:text-trustpilot-green transition-colors">
              How It Works
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Button 
              size="default"
              onClick={() => window.open(getTelegramLink(), '_blank')}
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}

