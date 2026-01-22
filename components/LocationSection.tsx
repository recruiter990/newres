'use client'

import { motion } from 'framer-motion'
import { MapPin, Building2 } from 'lucide-react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { Suspense } from 'react'
import dynamic from 'next/dynamic'

// Dynamically import 3D globe to reduce initial bundle size
const LocationGlobe = dynamic(() => import('./LocationGlobe'), {
  ssr: false,
  loading: () => null,
})

export default function LocationSection() {
  return (
    <section className="relative py-24 px-4">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 font-serif text-4xl font-bold md:text-5xl">
            <span className="text-gradient">Our Location</span>
          </h2>
          <p className="text-lg text-gray-300">
            Based in the heart of Italy's beautiful Marche region
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* 3D Globe Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-strong rounded-2xl p-8 h-[400px]"
          >
            <Canvas>
              <Suspense fallback={null}>
                <PerspectiveCamera makeDefault position={[0, 0, 5]} />
                <ambientLight intensity={0.6} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#d4af37" />
                <LocationGlobe />
                <OrbitControls
                  enableZoom={false}
                  enablePan={false}
                  autoRotate
                  autoRotateSpeed={1}
                />
              </Suspense>
            </Canvas>
          </motion.div>

          {/* Address Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-strong rounded-2xl p-8 md:p-12 flex flex-col justify-center"
          >
            <div className="mb-6 inline-flex rounded-lg bg-luxury-gold/10 p-3 w-fit">
              <Building2 className="h-8 w-8 text-luxury-gold" />
            </div>
            <h3 className="mb-4 font-serif text-3xl font-bold text-white">
              Headquarters & Consulting Base
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-6 w-6 text-luxury-gold mt-1 flex-shrink-0" />
                <div>
                  <p className="text-xl font-semibold text-white mb-1">Senigallia, Marche, Italy</p>
                  <p className="text-gray-400">
                    Strategically located in one of Italy's most beautiful coastal regions,
                    Senigallia serves as our base for real estate consulting and market intelligence
                    services throughout Italy.
                  </p>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-gray-700">
                <p className="text-gray-300 leading-relaxed">
                  From this prime location, we provide expert guidance to clients across Italy,
                  leveraging local market knowledge and international expertise to deliver
                  exceptional real estate consulting services.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

