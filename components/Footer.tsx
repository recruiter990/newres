'use client'

import { MapPin, Mail, Linkedin, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative border-t border-gray-800 bg-luxury-darker py-12 px-4">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Location Info */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-luxury-gold" />
              <h3 className="font-semibold text-white">Location</h3>
            </div>
            <p className="text-gray-400">
              Based in Senigallia, Italy
            </p>
            <p className="text-gray-400">
              Real Estate Consulting & Market Intelligence
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 font-semibold text-white">Services</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Property Analysis</li>
              <li>Market Intelligence</li>
              <li>Investment Consulting</li>
              <li>AI-Powered Insights</li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="mb-4 font-semibold text-white">Connect</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="rounded-lg bg-luxury-slate p-2 text-gray-400 transition-colors hover:bg-luxury-gold/10 hover:text-luxury-gold"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="rounded-lg bg-luxury-slate p-2 text-gray-400 transition-colors hover:bg-luxury-gold/10 hover:text-luxury-gold"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="rounded-lg bg-luxury-slate p-2 text-gray-400 transition-colors hover:bg-luxury-gold/10 hover:text-luxury-gold"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-800 pt-8 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Italian Real Estate Intelligence. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

