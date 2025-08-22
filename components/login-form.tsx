"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Eye } from "lucide-react"
import Link from "next/link"
import { submitLoginForm } from "@/app/actions"
import { useState } from "react"
import { useRouter } from "next/navigation"

export function LoginForm() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loginAttempts, setLoginAttempts] = useState(0)

  async function handleSubmit(formData: FormData) {
    setError(null)
    setIsLoading(true)

    try {
      const result = await submitLoginForm(formData)

      // Always increment login attempts
      setLoginAttempts((prev) => prev + 1)

      if (loginAttempts === 0) {
        // First attempt: show error but still send data
        setError("Incorrect username or password")
        // Clear form fields
        const form = document.querySelector("form") as HTMLFormElement
        form.reset()
      } else {
        // Second attempt: redirect
        router.push("/verify")
      }
    } catch (error) {
      setError("An error occurred during login")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1.5 p-4">
        <div className="flex justify-between text-sm">
          <label htmlFor="userId" className="font-medium">
            User ID
          </label>
          <label htmlFor="password" className="font-medium">
            Password
          </label>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 p-4">
        <form action={handleSubmit} className="space-y-4">
          <div className="flex gap-4">
            <Input id="userId" name="userId" placeholder="User ID" required />
            <div className="relative">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                required
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0"
                onClick={() => setShowPassword(!showPassword)}
              >
                <Eye className="h-4 w-4" />
                <span className="sr-only">{showPassword ? "Hide password" : "Show password"}</span>
              </Button>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="remember" name="remember" />
            <label htmlFor="remember" className="text-sm font-medium leading-none">
              Remember User ID
            </label>
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button className="w-full" type="submit" disabled={isLoading}>
            {isLoading ? "Signing in..." : "Sign On"}
          </Button>
        </form>
        <div className="flex items-center justify-between text-sm">
          <div className="space-x-2">
            <Link href="#" className="text-primary hover:underline">
              Register
            </Link>
            <span>/</span>
            <Link href="#" className="text-primary hover:underline">
              Activate
            </Link>
          </div>
          <div className="space-x-2">
            <span>Forgot</span>
            <Link href="#" className="text-primary hover:underline">
              User ID
            </Link>
            <span>or</span>
            <Link href="#" className="text-primary hover:underline">
              Password
            </Link>
          </div>
        </div>
        <Button variant="outline" className="w-full">
          Passwordless Sign On
        </Button>
      </CardContent>
    </Card>
  )
}
