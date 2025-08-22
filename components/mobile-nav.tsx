import Link from "next/link"
import { CreditCard, Landmark, Home, PiggyBank } from "lucide-react"

export function MobileNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t bg-white lg:hidden">
      <div className="grid grid-cols-4">
        <Link href="#" className="flex flex-col items-center gap-1 p-3 text-center">
          <CreditCard className="h-6 w-6 text-primary" />
          <span className="text-xs">Credit Cards</span>
        </Link>
        <Link href="#" className="flex flex-col items-center gap-1 p-3 text-center">
          <Landmark className="h-6 w-6 text-primary" />
          <span className="text-xs">Checking</span>
        </Link>
        <Link href="#" className="flex flex-col items-center gap-1 p-3 text-center">
          <Home className="h-6 w-6 text-primary" />
          <span className="text-xs">Mortgage</span>
        </Link>
        <Link href="#" className="flex flex-col items-center gap-1 p-3 text-center">
          <PiggyBank className="h-6 w-6 text-primary" />
          <span className="text-xs">Loans</span>
        </Link>
      </div>
    </nav>
  )
}
