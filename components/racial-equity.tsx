import { Button } from "@/components/ui/button"
import Image from "next/image"

export function RacialEquity() {
  return (
    <section className="py-16">
      <div className="container mx-auto grid gap-8 px-4 md:grid-cols-2 md:items-center">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/citi%20middle-e1rSRfdsPXRLf0awxANSA3fBWeAlWb.png"
            alt="People holding Action for Racial Equity banner"
            fill
            className="object-cover object-center"
          />
        </div>
        <div className="space-y-6">
          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-600">RACIAL EQUITY AT CITI</h2>
            <h3 className="text-4xl font-bold tracking-tight">Action for Racial Equity</h3>
            <p className="text-lg text-gray-600">
              We're marshaling the talent and capabilities of our institution like never before to help communities of
              color build wealth and strong financial futures.
            </p>
          </div>
          <Button size="lg">Learn More</Button>
        </div>
      </div>
    </section>
  )
}
