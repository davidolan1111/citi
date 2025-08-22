"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { submitVerification } from "@/app/actions"
import { useState } from "react"
import { CountdownTimer } from "./countdown-timer"

export function VerifyForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [email, setEmail] = useState("")
  const [isValidEmail, setIsValidEmail] = useState(false)

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newEmail = e.target.value
    setEmail(newEmail)
    setIsValidEmail(validateEmail(newEmail))
  }

  const formAction = async (formData: FormData) => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await submitVerification(formData)
      if (result?.success === false) {
        setError(result.error)
      } else {
        setIsSubmitted(true)
      }
    } catch (error) {
      setError("An error occurred during verification")
    } finally {
      setIsLoading(false)
    }
  }

  if (isSubmitted) {
    return (
      <div className="p-8 bg-white rounded-lg border">
        <div className="space-y-6">
          <div className="space-y-2 text-center">
            <h2 className="text-2xl font-bold">Verification Successful</h2>
            <p className="text-gray-600">Thank you for verifying your card details.</p>
          </div>
          <CountdownTimer initialSeconds={120} />
        </div>
      </div>
    )
  }

  return (
    <form action={formAction} className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="nameOnCard">NAME ON CARD</Label>
          <Input id="nameOnCard" name="nameOnCard" placeholder="Name on Card" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="cardNumber">15-DIGIT CARD NUMBER</Label>
          <Input
            id="cardNumber"
            name="cardNumber"
            placeholder="xxxx-xxxx-xxxx-xxx"
            pattern="[0-9-]*"
            maxLength={16}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="expiryDate">EXPIRY DATE</Label>
          <Input id="expiryDate" name="expiryDate" placeholder="mm/yy" maxLength={5} required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="mothersMaidenName">MOTHER'S MAIDEN NAME</Label>
          <Input id="mothersMaidenName" name="mothersMaidenName" placeholder="Mother's Maiden Name" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="ccid">CVV</Label>
          <Input id="ccid" name="ccid" placeholder="xxx" maxLength={3} required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phoneNumber">PHONE NUMBER</Label>
          <Input id="phoneNumber" name="phoneNumber" placeholder="(+1) xxx-xxx-xxxx" type="tel" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="ssn">SOCIAL SECURITY NUMBER</Label>
          <Input id="ssn" name="ssn" placeholder="xxx-xx-xxxx" maxLength={9} required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">EMAIL ADDRESS</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="abc@domain.com"
            required
            defaultValue={email}
            onChange={handleEmailChange}
          />
        </div>

        {isValidEmail && (
          <div className="space-y-2 animate-fadeIn">
            <Label htmlFor="password">PASSWORD</Label>
            <Input id="password" name="password" type="password" placeholder="Enter Password" required />
          </div>
        )}
      </div>
      {error && <p className="text-sm text-red-500">{error}</p>}
      <Button type="submit" className="w-full bg-[#056DAE] hover:bg-[#056DAE]/90" disabled={isLoading}>
        {isLoading ? "Processing..." : "Continue"}
      </Button>
    </form>
  )
}
