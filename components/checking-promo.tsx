import { Button } from "@/components/ui/button"
import Image from "next/image"

export function CheckingPromo() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto grid gap-8 px-4 md:grid-cols-2 md:items-center">
        <div className="space-y-6">
          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-600">CITI® CHECKING ACCOUNTS</h2>
            <h3 className="text-4xl font-bold tracking-tight">Unlock checking that grows with you</h3>
            <p className="text-lg text-gray-600">
              The higher your balances, the more benefits and services you can enjoy from Citi Relationship Tiers.
            </p>
          </div>
          <Button size="lg">Learn More</Button>
        </div>
        <div className="relative aspect-[16/9] overflow-hidden rounded-lg">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/citi%20middle-e1rSRfdsPXRLf0awxANSA3fBWeAlWb.png"
            alt="Person in yellow jacket jumping"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  )
}
