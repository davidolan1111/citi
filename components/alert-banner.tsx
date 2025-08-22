"use client"

import { X } from "lucide-react"
import { useState } from "react"

export function AlertBanner() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="bg-[#f5f7f9] px-4 py-3">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-start gap-2">
          <div className="w-6 h-6 rounded-full bg-black p-1 text-white">ℹ</div>
          <p className="text-sm">
            Our thoughts are with those impacted by the California wildfires. For account assistance, please call the
            number on your card. Please visit the Citi Mobile® App for your banking needs.
          </p>
        </div>
        <button onClick={() => setIsVisible(false)} className="text-gray-500 hover:text-gray-700">
          <X className="h-5 w-5" />
          <span className="sr-only">Dismiss</span>
        </button>
      </div>
    </div>
  )
}
