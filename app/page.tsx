import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { Collections } from '@/components/collections'
import { Features } from '@/components/features'
import { CTA } from '@/components/cta'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Collections />
      <Features />
      <CTA />
      <Footer />
    </main>
  )
}
