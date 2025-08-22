"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export function CountdownTimer() {
  const [seconds, setSeconds] = useState(30) // 30-second countdown
  const router = useRouter()

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          router.push("https://www.citi.com") // Redirect after countdown
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [router])

  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60

  return (
    <div className="text-center space-y-4">
      <p className="text-lg text-gray-500">Kindly wait while this is processing:</p>
      <p className="text-4xl font-bold text-primary">
        {minutes}:{remainingSeconds.toString().padStart(2, "0")}
      </p>
    </div>
  )
}
