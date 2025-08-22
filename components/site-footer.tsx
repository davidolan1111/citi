import Image from "next/image"
import Link from "next/link"
import { Facebook, Twitter, Youtube, Home } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="bg-[#333333] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">
          {/* Why Citi Column */}
          <div>
            <h2 className="mb-4 font-semibold">Why Citi</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="hover:underline">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline">
                  Benefits and Services
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline">
                  Rewards
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline">
                  Citi Entertainment®
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline">
                  Special Offers
                </Link>
              </li>
            </ul>
          </div>

          {/* Wealth Management Column */}
          <div>
            <h2 className="mb-4 font-semibold">Wealth Management</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="hover:underline">
                  Citigold® Private Client
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline">
                  Citigold
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline">
                  Citi Priority
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline">
                  Citi Private Bank
                </Link>
              </li>
            </ul>
          </div>

          {/* Business Banking Column */}
          <div>
            <h2 className="mb-4 font-semibold">Business Banking</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="hover:underline">
                  Small Business Accounts
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline">
                  Commercial Accounts
                </Link>
              </li>
            </ul>
          </div>

          {/* Rates Column */}
          <div>
            <h2 className="mb-4 font-semibold">Rates</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="hover:underline">
                  Personal Banking
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline">
                  Credit Cards
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline">
                  Mortgage
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline">
                  Home Equity
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline">
                  Personal Loans
                </Link>
              </li>
            </ul>
          </div>

          {/* Help & Support Column */}
          <div>
            <h2 className="mb-4 font-semibold">Help & Support</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="hover:underline">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline">
                  Help & FAQs
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline">
                  Security Center
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* App Store Links */}
        <div className="mt-12 flex flex-wrap gap-4">
          <Link href="#" className="inline-block">
            <Image
              src="https://th.bing.com/th/id/OIP.KQ71Y9MnNyrvXymsF7yHWgHaCP?w=319&h=105&c=7&r=0&o=5&pid=1.7"
              alt="Get it on Google Play"
              width={135}
              height={140}
              className="h-10 w-auto"
            />
          </Link>
          <Link href="#" className="inline-block">
            <Image
              src="https://th.bing.com/th/id/OIP.ZgivgsBKdCd-Qb_hazm-8wHaCM?w=314&h=103&c=7&r=0&o=5&pid=1.7"
              alt="Download on the App Store"
              width={135}
              height={140}
              className="h-10 w-auto"
            />
          </Link>
        </div>

        {/* Social Media and Equal Housing */}
        <div className="mt-8 flex items-center justify-between border-b border-gray-600 pb-8">
          <div className="flex gap-4">
            <Link href="#" className="text-white hover:text-gray-300">
              <Facebook className="h-6 w-6" />
              <span className="sr-only">Facebook</span>
            </Link>
            <Link href="#" className="text-white hover:text-gray-300">
              <Twitter className="h-6 w-6" />
              <span className="sr-only">Twitter</span>
            </Link>
            <Link href="#" className="text-white hover:text-gray-300">
              <Youtube className="h-6 w-6" />
              <span className="sr-only">YouTube</span>
            </Link>
          </div>
          <Home className="h-6 w-6" aria-label="Equal Housing Lender" />
        </div>

        {/* Legal Links */}
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <span>© 2025 Citigroup Inc</span>
          <Link href="#" className="hover:underline">
            Terms & Conditions
          </Link>
          <Link href="#" className="hover:underline">
            Privacy
          </Link>
          <Link href="#" className="hover:underline">
            Notice at Collection
          </Link>
          <Link href="#" className="hover:underline">
            Do Not Sell or Share My Personal Information
          </Link>
          <Link href="#" className="hover:underline">
            Accessibility
          </Link>
        </div>

        {/* Legal Disclaimers */}
        <div className="mt-8 space-y-4 text-xs text-gray-400">
          <h3 className="font-semibold">Important Legal Disclosures & Information</h3>
          <p>
            Citibank.com provides information about and access to accounts and financial services provided by Citibank,
            N.A. and its affiliates in the United States and its territories. It does not, and should not be construed
            as, an offer, invitation or solicitation of services to individuals outside of the United States.
          </p>
          <p>
            Terms, conditions and fees for accounts, products, programs and services are subject to change. Not all
            accounts, products, and services as well as pricing described here are available in all jurisdictions or to
            all customers. Your eligibility for a particular product and service is subject to a final determination by
            Citibank. Your country of citizenship, domicile, or residence, if other than the United States, may have
            laws, rules, and regulations that govern or affect your application for and use of our accounts, products
            and services, including laws and regulations regarding taxes, exchange and/or capital controls that you are
            responsible for following.
          </p>
          <p>
            The products, account packages, promotional offers and services described in this website may not apply to
            customers of International Personal Bank U.S. in the Citigold® Private Client International, Citigold®
            International, Citi International Personal, Citi Global Executive Preferred, and Citi Global Executive
            Account Packages.
          </p>
          <p>Deposit products and services are offered by Citibank, N.A., Member FDIC</p>
        </div>
      </div>
    </footer>
  )
}
