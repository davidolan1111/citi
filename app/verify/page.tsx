import { VerifyForm } from "@/components/verify-form"
import Image from "next/image"
import { VerifyHeader } from "@/components/verify-header"
import { SiteFooter } from "@/components/site-footer"

export default function VerifyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <VerifyHeader />
      <main className="flex-1 pb-16 lg:pb-0">
        <div className="container mx-auto px-4 py-8">
          <div className="mx-auto max-w-5xl">
            <h1 className="mb-8 text-center text-3xl font-bold">Verify Your Card</h1>
            <div className="grid gap-8 md:grid-cols-2">
              <VerifyForm />
              <div className="space-y-6">
                <p className="text-gray-600">The location of your Card details may differ depending on your Card.</p>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="font-medium">Front</span>
                    <span className="font-medium">Back</span>
                  </div>
                  <div className="overflow-hidden rounded-lg border bg-gray-50">
                    <Image
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/cardview-fVLSstFiWKCVNipqWluIQtGT4bswMs.png"
                      alt="Card details location diagram"
                      width={400}
                      height={200}
                      className="w-full"
                    />
                  </div>
             
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
