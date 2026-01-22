'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Suspense } from 'react'
import dynamic from 'next/dynamic'

// Dynamically import 3D scene to reduce initial bundle size
const Hero3DScene = dynamic(() => import('./Hero3DScene'), {
  ssr: false,
  loading: () => null,
})

export default function Hero() {
  const scrollToTool = () => {
    const toolSection = document.getElementById('ai-tool')
    toolSection?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas>
          <Suspense fallback={null}>
            <PerspectiveCamera makeDefault position={[0, 0, 5]} />
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#d4af37" />
            <Hero3DScene />
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate
              autoRotateSpeed={0.5}
              minPolarAngle={Math.PI / 3}
              maxPolarAngle={Math.PI / 2.2}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-luxury-dark/60 via-luxury-dark/40 to-luxury-dark/80" />

      {/* Content */}
      <div className="relative z-20 flex h-full items-center justify-center px-4">
        <div className="max-w-5xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6 font-serif text-5xl font-bold leading-tight md:text-7xl lg:text-8xl"
          >
            <span className="text-gradient">
              AI-Powered Real Estate
            </span>
            <br />
            <span className="text-white">Intelligence for Italy</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-10 text-xl text-gray-300 md:text-2xl"
          >
            Smart insights for buyers, sellers, and investors
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            onClick={scrollToTool}
            className="group relative overflow-hidden rounded-lg bg-gradient-to-r from-luxury-gold to-luxury-gold-light px-8 py-4 text-lg font-semibold text-luxury-dark transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(212,175,55,0.5)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              Analyze the Market
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-luxury-gold-light to-luxury-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </motion.button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, repeat: Infinity, repeatType: 'reverse', duration: 2 }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2"
      >
        <div className="h-8 w-0.5 bg-luxury-gold" />
      </motion.div>
    </section>
  )
}

