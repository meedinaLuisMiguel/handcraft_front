"use client"

import type React from "react"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export function RegisterForm() {
  const searchParams = useSearchParams()
  const defaultType = searchParams.get("type") || "customer"

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    userType: defaultType,
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match")
      setIsLoading(false)
      return
    }

    try {
      // TODO: Implement actual registration logic
      console.log("[v0] Registration attempt:", {
        name: formData.name,
        email: formData.email,
        userType: formData.userType,
      })

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // For now, just show success
      alert(`Registration successful as ${formData.userType}! (Demo mode)`)
    } catch (err) {
      setError("Registration failed. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Create Account</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label className="font-[family-name:var(--font-dm-sans)]">I want to:</Label>
            <RadioGroup
              value={formData.userType}
              onValueChange={(value) => updateFormData("userType", value)}
              className="flex flex-col space-y-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="customer" id="customer" />
                <Label htmlFor="customer" className="font-[family-name:var(--font-dm-sans)]">
                  Shop for handcrafted items
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="seller" id="seller" />
                <Label htmlFor="seller" className="font-[family-name:var(--font-dm-sans)]">
                  Sell my handcrafted items
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name" className="font-[family-name:var(--font-dm-sans)]">
              Full Name
            </Label>
            <Input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => updateFormData("name", e.target.value)}
              required
              className="font-[family-name:var(--font-dm-sans)]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="font-[family-name:var(--font-dm-sans)]">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => updateFormData("email", e.target.value)}
              required
              className="font-[family-name:var(--font-dm-sans)]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="font-[family-name:var(--font-dm-sans)]">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              value={formData.password}
              onChange={(e) => updateFormData("password", e.target.value)}
              required
              className="font-[family-name:var(--font-dm-sans)]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="font-[family-name:var(--font-dm-sans)]">
              Confirm Password
            </Label>
            <Input
              id="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={(e) => updateFormData("confirmPassword", e.target.value)}
              required
              className="font-[family-name:var(--font-dm-sans)]"
            />
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading
              ? "Creating Account..."
              : `Create ${formData.userType === "seller" ? "Seller" : "Customer"} Account`}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
