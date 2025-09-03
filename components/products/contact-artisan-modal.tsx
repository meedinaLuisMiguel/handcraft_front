"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MapPin } from "lucide-react"

interface ContactArtisanModalProps {
  isOpen: boolean
  onClose: () => void
  artisan: {
    name: string
    avatar: string
    location: string
  }
  product: {
    name: string
    id: string
  }
}

export function ContactArtisanModal({ isOpen, onClose, artisan, product }: ContactArtisanModalProps) {
  const [message, setMessage] = useState("")
  const [subject, setSubject] = useState(`Inquiry about ${product.name}`)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // TODO: Implement actual message sending
      console.log("[v0] Sending message to artisan:", {
        artisan: artisan.name,
        product: product.name,
        subject,
        message,
      })

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Close modal and show success
      onClose()
      alert("Message sent successfully! The artisan will respond within 24 hours.")
    } catch (error) {
      console.error("Error sending message:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-[family-name:var(--font-space-grotesk)]">Contact Artisan</DialogTitle>
          <DialogDescription className="font-[family-name:var(--font-dm-sans)]">
            Send a message directly to the artisan about this product or custom orders.
          </DialogDescription>
        </DialogHeader>

        {/* Artisan Info */}
        <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
          <Avatar className="w-12 h-12">
            <AvatarImage src={artisan.avatar || "/placeholder.svg"} alt={artisan.name} />
            <AvatarFallback>{artisan.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-semibold font-[family-name:var(--font-space-grotesk)]">{artisan.name}</h3>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="w-3 h-3" />
              <span className="font-[family-name:var(--font-dm-sans)]">{artisan.location}</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="subject" className="font-[family-name:var(--font-dm-sans)]">
              Subject
            </Label>
            <Input
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="font-[family-name:var(--font-dm-sans)]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="font-[family-name:var(--font-dm-sans)]">
              Message
            </Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Hi! I'm interested in your work and would love to learn more about..."
              rows={4}
              required
              className="font-[family-name:var(--font-dm-sans)]"
            />
          </div>

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
