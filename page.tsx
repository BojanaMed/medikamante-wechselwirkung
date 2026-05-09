import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { InteractionsSection } from "@/components/interactions-section"
import { SourcesSection } from "@/components/sources-section"
import { SmartCaptureSection } from "@/components/smart-capture-section"
import { HouseholdSection } from "@/components/household-section"
import { ExportSection } from "@/components/export-section"
import { CapabilitiesSection } from "@/components/capabilities-section"
import { PrivacySection } from "@/components/privacy-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroSection />
        <InteractionsSection />
        <SourcesSection />
        <SmartCaptureSection />
        <HouseholdSection />
        <ExportSection />
        <CapabilitiesSection />
        <PrivacySection />
      </main>
      <Footer />
    </>
  )
}
