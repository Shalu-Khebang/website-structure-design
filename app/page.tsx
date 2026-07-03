import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { HeroBento } from "@/components/hero-bento"
import { WhyAnka } from "@/components/why-anka"
import { GpuInstances } from "@/components/gpu-instances"
import { InfrastructureArchitecture } from "@/components/infrastructure-architecture"
import { DocumentationGrid } from "@/components/documentation-grid"
import { FaqSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <div className="min-h-screen dot-grid-bg">
      <Navbar />
      <main>
        <HeroSection />
        <HeroBento />
        <WhyAnka />
        <GpuInstances />
        <Infrastructure />
        <Capabilties/>
        <DocumentationGrid />
        <Pricing />
        <FaqSection />
      </main>
      <Footer />
    </div>
  )
}
