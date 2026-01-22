import Hero from '@/components/Hero'
import AboutSection from '@/components/AboutSection'
import AITool from '@/components/AITool'
import LocationSection from '@/components/LocationSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <AboutSection />
      <AITool />
      <LocationSection />
      <Footer />
    </main>
  )
}

