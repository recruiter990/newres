'use client'

import { motion } from 'framer-motion'
import { MapPin, TrendingUp, DollarSign, CheckCircle, Lightbulb } from 'lucide-react'

interface AnalysisResult {
  bestLocations?: string
  marketTrends?: string
  investmentPotential?: string
  easeOfTransaction?: string
  expertTips?: string
}

const sections = [
  { key: 'bestLocations' as keyof AnalysisResult, icon: MapPin, title: 'Best Locations', color: 'text-blue-400' },
  { key: 'marketTrends' as keyof AnalysisResult, icon: TrendingUp, title: 'Market Trends', color: 'text-green-400' },
  { key: 'investmentPotential' as keyof AnalysisResult, icon: DollarSign, title: 'Investment Potential', color: 'text-luxury-gold' },
  { key: 'easeOfTransaction' as keyof AnalysisResult, icon: CheckCircle, title: 'Ease of Transaction', color: 'text-purple-400' },
  { key: 'expertTips' as keyof AnalysisResult, icon: Lightbulb, title: 'Expert Tips', color: 'text-yellow-400' },
]

export default function ResultsPanel({ results }: { results: AnalysisResult }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      transition={{ duration: 0.6 }}
      className="mt-12 glass-strong rounded-2xl p-8 md:p-12"
    >
      <h3 className="mb-8 font-serif text-3xl font-bold text-white">
        <span className="text-gradient">Analysis Results</span>
      </h3>

      <div className="space-y-6">
        {sections.map((section, index) => {
          const Icon = section.icon
          const content = results[section.key]

          if (!content) return null

          return (
            <motion.div
              key={section.key}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="gradient-border rounded-xl p-6"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className={`rounded-lg bg-luxury-gold/10 p-2 ${section.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h4 className="text-xl font-semibold text-white">{section.title}</h4>
              </div>
              <p className="text-gray-300 leading-relaxed whitespace-pre-line">{content}</p>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}

