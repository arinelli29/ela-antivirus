import HeroSection from '@/components/HeroSection'
import VirusSection from '@/components/VirusSection'
import AntiviraisSection from '@/components/AntiviraisSection'
import ClassesSection from '@/components/ClassesSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <VirusSection />
      <AntiviraisSection />
      <ClassesSection />
      <Footer />
    </main>
  )
}
