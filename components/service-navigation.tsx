import Link from "next/link"
import { CreditCard, Landmark, Home, PiggyBank, TrendingUp, Building2 } from "lucide-react"

export function ServiceNavigation() {
  const services = [
    { name: "Credit Cards", icon: CreditCard },
    { name: "Checking Solutions", icon: Landmark },
    { name: "Mortgage", icon: Home },
    { name: "Personal Loans", icon: PiggyBank },
    { name: "Investing Options", icon: TrendingUp },
    { name: "Small Business", icon: Building2 },
  ]

  return (
    <nav className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-3 gap-4 md:grid-cols-6">
        {services.map((service) => {
          const Icon = service.icon
          return (
            <Link
              key={service.name}
              href="#"
              className="flex flex-col items-center gap-2 rounded-lg p-4 text-center transition-colors hover:bg-gray-50"
            >
              <Icon className="h-6 w-6 text-primary" />
              <span className="text-sm font-medium">{service.name}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
