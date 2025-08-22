import { AlertBanner } from "@/components/alert-banner"
import { CheckingPromo } from "@/components/checking-promo"
import { CreditCardsSection } from "@/components/credit-cards-section"
import { LoginForm } from "@/components/login-form"
import { MobileNav } from "@/components/mobile-nav"
import { PromotionalSections } from "@/components/promotional-sections"

import { ServiceNavigation } from "@/components/service-navigation"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <AlertBanner />
      <main className="flex-1 pb-16 lg:pb-0">
        <div className="container mx-auto flex flex-col gap-8 px-4 py-8 lg:flex-row">
          <CreditCardsSection />
          <div className="w-full lg:w-1/3">
            <LoginForm />
          </div>
        </div>
        <div className="hidden lg:block">
          <ServiceNavigation />
        </div>
        <PromotionalSections />
        <CheckingPromo />

      </main>
      <MobileNav />
      <SiteFooter />
    </div>
  )
}
