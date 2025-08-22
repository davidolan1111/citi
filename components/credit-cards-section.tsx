import { Button } from "@/components/ui/button"
import Image from "next/image"

export function CreditCardsSection() {
  return (
    <section className="w-full flex-1">
     <div className="space-y-8 md:flex md:space-y-0 md:space-x-8">
  <div className="max-w-2xl space-y-4">
    <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-600">
      CITI® CREDIT CARDS
    </h2>
    <h1 className="text-4xl font-bold text-[#333333]">
      Choose the right Citi® credit card for you
    </h1>
    <p className="text-lg text-gray-600">
      Whether you want Cash Back, Great Airline Miles, Rewards for Costco Members, or a Low Intro Rate, the choice is all yours.
    </p>
  </div>
  <div className="w-full h-full">
    <Image
      src="https://online.citi.com/JRS/banners/homepage2/7715_Hero_MPC.png"
      alt="Citi Custom Cash Card"
      width={320}
      height={600}
      className="rounded-lg shadow-lg"
    />
  </div>
  
</div>
 <div className="my-5">
   <Button size="lg" className="bg-[#056DAE] hover:bg-[#056DAE]/90 text-white px-8">
            Learn More
       </Button></div>
    </section>
  )
}
