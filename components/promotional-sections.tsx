import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function PromotionalSections() {
  return (
    <div className="container mx-auto grid gap-6 px-4 py-8 md:grid-cols-3">
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold uppercase tracking-wide text-gray-600">
            CITI® CHECKING ACCOUNTS
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Image
            src="https://online.citi.com/JRS/banners/modules/HP_7430_M1M7_Image.jpg"
            alt="Family enjoying outdoors"
            width={400}
            height={300}
            className="rounded-lg"
          />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold uppercase tracking-wide text-gray-600">
            CITI® SAVINGS ACCOUNTS
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Image
            src="https://online.citi.com/JRS/banners/modules/HP_7591_Module_3UP.jpg"
            alt="Urban lifestyle"
            width={400}
            height={300}
            className="rounded-lg"
          />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold uppercase tracking-wide text-gray-600">
            CITI® / AADVANTAGE® CREDIT CARDS
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Image
            src="https://online.citi.com/JRS/banners/modules/AAStack_560x315_noangle.jpg"
            alt="Credit cards collection"
            width={400}
            height={300}
            className="rounded-lg"
          />
        </CardContent>
      </Card>
    </div>
  )
}
