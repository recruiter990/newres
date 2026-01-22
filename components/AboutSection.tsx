'use client'

import { motion } from 'framer-motion'
import { Award, Globe, TrendingUp, Users } from 'lucide-react'

const features = [
  {
    icon: Globe,
    title: 'International Expertise',
    description: 'Deep understanding of global and Italian real estate markets',
  },
  {
    icon: TrendingUp,
    title: 'Market Intelligence',
    description: 'Data-driven insights powered by advanced AI analytics',
  },
  {
    icon: Award,
    title: 'Premium Consulting',
    description: 'Tailored strategies for high-value property transactions',
  },
  {
    icon: Users,
    title: 'Investor Focused',
    description: 'Specialized guidance for property investors and owners',
  },
]

export default function AboutSection() {
  return (
    <section className="relative py-24 px-4">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-6 font-serif text-4xl font-bold md:text-5xl">
            <span className="text-gradient">Expert Real Estate</span>
            <br />
            <span className="text-white">Consulting & Intelligence</span>
          </h2>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-300">
            With extensive experience in international real estate markets and a deep understanding
            of the Italian property landscape, we provide premium consulting services backed by
            cutting-edge AI technology. Our approach combines traditional market expertise with
            innovative data analysis to deliver actionable insights for discerning clients.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass rounded-xl p-6 transition-all duration-300 hover:scale-105 hover:border-luxury-gold/50"
              >
                <div className="mb-4 inline-flex rounded-lg bg-luxury-gold/10 p-3">
                  <Icon className="h-6 w-6 text-luxury-gold" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

