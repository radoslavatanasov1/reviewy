'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from './ui/button'
import { StarFilledIcon, CheckCircledIcon } from '@radix-ui/react-icons'
import { getOrderTelegramLink } from '@/lib/constants'

export default function PricingCalculator() {
  const [reviewCount, setReviewCount] = useState(50)
  const [reviewType, setReviewType] = useState<'normal' | 'verified'>('normal')

  const calculatePrice = () => {
    let pricePerReview: number
    
    if (reviewCount < 50) {
      pricePerReview = reviewType === 'normal' ? 10 : 15
    } else {
      pricePerReview = reviewType === 'normal' ? 6 : 8
    }
    
    return reviewCount * pricePerReview
  }

  const totalPrice = calculatePrice()
  const pricePerReview = reviewCount < 50 
    ? (reviewType === 'normal' ? 10 : 15)
    : (reviewType === 'normal' ? 6 : 8)

  const savings = reviewCount >= 50 ? (reviewCount * (reviewType === 'normal' ? 4 : 7)) : 0

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-trustpilot-dark sm:text-4xl lg:text-5xl mb-4">
            Calculate Your Price
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Transparent pricing with bulk discounts. The more you order, the more you save.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
            <div className="p-6 sm:p-10">
              {/* Review Type Selection */}
              <div className="mb-8">
                <label className="block text-sm font-semibold text-gray-700 mb-4">
                  Select Review Type
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setReviewType('normal')}
                    className={`p-6 rounded-xl border-2 transition-all ${
                      reviewType === 'normal'
                        ? 'border-trustpilot-green bg-green-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-lg font-semibold text-trustpilot-dark">Normal Review</span>
                      {reviewType === 'normal' && (
                        <CheckCircledIcon className="h-6 w-6 text-trustpilot-green" />
                      )}
                    </div>
                    <div className="flex items-center gap-1 mb-2">
                      <StarFilledIcon className="h-4 w-4 text-yellow-400" />
                      <StarFilledIcon className="h-4 w-4 text-yellow-400" />
                      <StarFilledIcon className="h-4 w-4 text-yellow-400" />
                      <StarFilledIcon className="h-4 w-4 text-yellow-400" />
                      <StarFilledIcon className="h-4 w-4 text-yellow-400" />
                    </div>
                    <p className="text-sm text-gray-600 text-left">Standard 5-star reviews from real-looking accounts</p>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setReviewType('verified')}
                    className={`p-6 rounded-xl border-2 transition-all ${
                      reviewType === 'verified'
                        ? 'border-trustpilot-green bg-green-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-lg font-semibold text-trustpilot-dark">Verified Review</span>
                      {reviewType === 'verified' && (
                        <CheckCircledIcon className="h-6 w-6 text-trustpilot-green" />
                      )}
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center gap-1">
                        <StarFilledIcon className="h-4 w-4 text-yellow-400" />
                        <StarFilledIcon className="h-4 w-4 text-yellow-400" />
                        <StarFilledIcon className="h-4 w-4 text-yellow-400" />
                        <StarFilledIcon className="h-4 w-4 text-yellow-400" />
                        <StarFilledIcon className="h-4 w-4 text-yellow-400" />
                      </div>
                      <span className="text-xs font-semibold text-trustpilot-green bg-green-100 px-2 py-1 rounded">VERIFIED</span>
                    </div>
                    <p className="text-sm text-gray-600 text-left">Premium verified reviews with purchase badges</p>
                  </motion.button>
                </div>
              </div>

              {/* Review Count Slider */}
              <div className="mb-8">
                <label className="block text-sm font-semibold text-gray-700 mb-4">
                  Number of Reviews: <span className="text-trustpilot-green text-2xl">{reviewCount}</span>
                </label>
                <input
                  type="range"
                  min="10"
                  max="500"
                  step="10"
                  value={reviewCount}
                  onChange={(e) => setReviewCount(Number(e.target.value))}
                  className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-trustpilot-green"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>10</span>
                  <span>100</span>
                  <span>200</span>
                  <span>300</span>
                  <span>400</span>
                  <span>500</span>
                </div>
              </div>

              {/* Bulk Discount Notice */}
              {reviewCount >= 50 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-8 p-4 bg-green-50 border border-green-200 rounded-xl"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircledIcon className="h-5 w-5 text-trustpilot-green mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-trustpilot-green">Bulk Discount Applied!</p>
                      <p className="text-sm text-gray-700 mt-1">
                        You're saving ${savings} with our 50+ review discount
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Price Breakdown */}
              <div className="bg-gray-50 rounded-2xl p-6 mb-8">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-600">Price per review:</span>
                  <span className="text-xl font-semibold text-trustpilot-dark">${pricePerReview}</span>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-600">Number of reviews:</span>
                  <span className="text-xl font-semibold text-trustpilot-dark">{reviewCount}</span>
                </div>
                <div className="border-t border-gray-300 my-4"></div>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-900">Total Price:</span>
                  <motion.span
                    key={totalPrice}
                    initial={{ scale: 1.2, color: '#22c55e' }}
                    animate={{ scale: 1, color: '#191919' }}
                    className="text-3xl font-bold text-trustpilot-dark"
                  >
                    ${totalPrice}
                  </motion.span>
                </div>
              </div>

              {/* Pricing Tiers Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="p-4 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200">
                  <h4 className="font-semibold text-trustpilot-dark mb-2">Standard Pricing</h4>
                  <p className="text-sm text-gray-700 mb-3">For orders under 50 reviews</p>
                  <div className="space-y-1 text-sm">
                    <p className="text-gray-700">Normal: <span className="font-semibold">$10/review</span></p>
                    <p className="text-gray-700">Verified: <span className="font-semibold">$15/review</span></p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-gradient-to-br from-green-50 to-green-100 border-2 border-trustpilot-green relative overflow-hidden">
                  <div className="absolute top-2 right-2 bg-trustpilot-green text-white text-xs font-bold px-2 py-1 rounded">
                    BEST VALUE
                  </div>
                  <h4 className="font-semibold text-trustpilot-dark mb-2">Bulk Discount</h4>
                  <p className="text-sm text-gray-700 mb-3">For orders 50+ reviews</p>
                  <div className="space-y-1 text-sm">
                    <p className="text-gray-700">Normal: <span className="font-semibold">$6/review</span></p>
                    <p className="text-gray-700">Verified: <span className="font-semibold">$8/review</span></p>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <Button 
                size="xl" 
                className="w-full text-lg"
                onClick={() => window.open(getOrderTelegramLink(reviewCount, reviewType, totalPrice), '_blank')}
              >
                Order {reviewCount} Reviews - ${totalPrice}
              </Button>

              <p className="text-center text-sm text-gray-500 mt-4">
                Delivery within 24-48 hours • 100% Money-back guarantee
              </p>
            </div>
          </div>
        </motion.div>

        {/* Features under calculator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-trustpilot-green mb-3">
              <CheckCircledIcon className="h-6 w-6" />
            </div>
            <h4 className="font-semibold text-trustpilot-dark mb-1">Guaranteed Delivery</h4>
            <p className="text-sm text-gray-600">All reviews delivered within 48 hours</p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-trustpilot-green mb-3">
              <CheckCircledIcon className="h-6 w-6" />
            </div>
            <h4 className="font-semibold text-trustpilot-dark mb-1">No Detection</h4>
            <p className="text-sm text-gray-600">100% safe and undetectable</p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-trustpilot-green mb-3">
              <CheckCircledIcon className="h-6 w-6" />
            </div>
            <h4 className="font-semibold text-trustpilot-dark mb-1">Permanent Reviews</h4>
            <p className="text-sm text-gray-600">Reviews never drop or disappear</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

