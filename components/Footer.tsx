'use client'

import { StarFilledIcon } from '@radix-ui/react-icons'

export default function Footer() {
  return (
    <footer className="bg-trustpilot-dark text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <StarFilledIcon className="h-8 w-8 text-trustpilot-green" />
              <span className="text-2xl font-bold">Reviewy</span>
            </div>
            <p className="text-gray-400 max-w-md mb-4">
              The premium review marketplace trusted by thousands of businesses worldwide. Get reviews that actually stick.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#pricing" className="hover:text-trustpilot-green transition-colors">Pricing</a></li>
              <li><a href="#features" className="hover:text-trustpilot-green transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-trustpilot-green transition-colors">How It Works</a></li>
              <li><a href="#faq" className="hover:text-trustpilot-green transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-trustpilot-green transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-trustpilot-green transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-trustpilot-green transition-colors">Refund Policy</a></li>
              <li><a href="#" className="hover:text-trustpilot-green transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2025 Reviewy. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm">
              Trusted by 10,000+ businesses worldwide
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

