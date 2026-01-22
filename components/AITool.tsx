'use client'

import { useState, FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Loader2 } from 'lucide-react'
import ResultsPanel from './ResultsPanel'

interface FormData {
  city: string
  propertyType: string
  budgetRange: string
  purpose: string
}

interface AnalysisResult {
  bestLocations?: string
  marketTrends?: string
  investmentPotential?: string
  easeOfTransaction?: string
  expertTips?: string
}

export default function AITool() {
  const [formData, setFormData] = useState<FormData>({
    city: '',
    propertyType: '',
    budgetRange: '',
    purpose: '',
  })
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<AnalysisResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResults(null)

    try {
      const response = await fetch('/api/real-estate-analysis', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Failed to generate analysis')
      }

      const data = await response.json()
      setResults(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="ai-tool" className="relative py-24 px-4">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <div className="mb-4 inline-flex rounded-full bg-luxury-gold/10 p-3">
            <Sparkles className="h-8 w-8 text-luxury-gold" />
          </div>
          <h2 className="mb-4 font-serif text-4xl font-bold md:text-5xl">
            <span className="text-gradient">AI Real Estate</span>
            <br />
            <span className="text-white">Analysis Tool</span>
          </h2>
          <p className="text-lg text-gray-300">
            Get intelligent insights tailored to your property needs
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-strong rounded-2xl p-8 md:p-12"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label htmlFor="city" className="mb-2 block text-sm font-medium text-gray-300">
                  City / Region
                </label>
                <input
                  type="text"
                  id="city"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="e.g., Milan, Rome, Florence"
                  className="w-full rounded-lg border border-gray-700 bg-luxury-slate px-4 py-3 text-white placeholder-gray-500 focus:border-luxury-gold focus:outline-none focus:ring-2 focus:ring-luxury-gold/50"
                />
              </div>

              <div>
                <label htmlFor="propertyType" className="mb-2 block text-sm font-medium text-gray-300">
                  Property Type
                </label>
                <select
                  id="propertyType"
                  required
                  value={formData.propertyType}
                  onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                  className="w-full rounded-lg border border-gray-700 bg-luxury-slate px-4 py-3 text-white focus:border-luxury-gold focus:outline-none focus:ring-2 focus:ring-luxury-gold/50"
                >
                  <option value="">Select property type</option>
                  <option value="apartment">Apartment</option>
                  <option value="villa">Villa</option>
                  <option value="commercial">Commercial</option>
                </select>
              </div>

              <div>
                <label htmlFor="budgetRange" className="mb-2 block text-sm font-medium text-gray-300">
                  Budget Range (€)
                </label>
                <select
                  id="budgetRange"
                  required
                  value={formData.budgetRange}
                  onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                  className="w-full rounded-lg border border-gray-700 bg-luxury-slate px-4 py-3 text-white focus:border-luxury-gold focus:outline-none focus:ring-2 focus:ring-luxury-gold/50"
                >
                  <option value="">Select budget range</option>
                  <option value="under-200k">Under €200,000</option>
                  <option value="200k-500k">€200,000 - €500,000</option>
                  <option value="500k-1m">€500,000 - €1,000,000</option>
                  <option value="1m-2m">€1,000,000 - €2,000,000</option>
                  <option value="over-2m">Over €2,000,000</option>
                </select>
              </div>

              <div>
                <label htmlFor="purpose" className="mb-2 block text-sm font-medium text-gray-300">
                  Purpose
                </label>
                <select
                  id="purpose"
                  required
                  value={formData.purpose}
                  onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                  className="w-full rounded-lg border border-gray-700 bg-luxury-slate px-4 py-3 text-white focus:border-luxury-gold focus:outline-none focus:ring-2 focus:ring-luxury-gold/50"
                >
                  <option value="">Select purpose</option>
                  <option value="buy">Buy</option>
                  <option value="sell">Sell</option>
                  <option value="invest">Invest</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-gradient-to-r from-luxury-gold to-luxury-gold-light px-8 py-4 text-lg font-semibold text-luxury-dark transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Generating AI Analysis...
                </span>
              ) : (
                'Generate AI Analysis'
              )}
            </button>
          </form>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-6 rounded-lg bg-red-500/10 border border-red-500/50 p-4 text-red-400"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {results && <ResultsPanel results={results} />}
        </AnimatePresence>
      </div>
    </section>
  )
}

