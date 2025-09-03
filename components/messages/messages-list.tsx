"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Search } from "lucide-react"
import { cn } from "@/lib/utils"

const conversations = [
  {
    id: "1",
    participant: {
      name: "Maria Rodriguez",
      avatar: "/placeholder.svg",
      type: "artisan",
    },
    lastMessage: "Thank you for your interest in my ceramic bowl! I'd be happy to create a custom piece for you.",
    timestamp: "2 hours ago",
    unread: true,
    product: "Handcrafted Ceramic Bowl",
  },
  {
    id: "2",
    participant: {
      name: "Yuki Tanaka",
      avatar: "/placeholder.svg",
      type: "artisan",
    },
    lastMessage: "The miyuki bracelet will be ready for shipping tomorrow. I'll send you the tracking information.",
    timestamp: "1 day ago",
    unread: false,
    product: "Miyuki Seed Bead Bracelet",
  },
  {
    id: "3",
    participant: {
      name: "Support Team",
      avatar: "/placeholder.svg",
      type: "support",
    },
    lastMessage: "Your order has been processed successfully. Is there anything else I can help you with?",
    timestamp: "3 days ago",
    unread: false,
    product: null,
  },
]

export function MessagesList() {
  const [selectedConversation, setSelectedConversation] = useState("1")
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="w-80 border-r border-border bg-card">
      <div className="p-4 border-b border-border">
        <h2 className="text-lg font-semibold mb-4 font-[family-name:var(--font-space-grotesk)]">Messages</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 font-[family-name:var(--font-dm-sans)]"
          />
        </div>
      </div>

      <div className="overflow-y-auto">
        {conversations.map((conversation) => (
          <div
            key={conversation.id}
            onClick={() => setSelectedConversation(conversation.id)}
            className={cn(
              "p-4 border-b border-border cursor-pointer hover:bg-muted/50 transition-colors",
              selectedConversation === conversation.id && "bg-muted",
            )}
          >
            <div className="flex items-start space-x-3">
              <Avatar className="w-10 h-10">
                <AvatarImage
                  src={conversation.participant.avatar || "/placeholder.svg"}
                  alt={conversation.participant.name}
                />
                <AvatarFallback>{conversation.participant.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-medium truncate font-[family-name:var(--font-space-grotesk)]">
                    {conversation.participant.name}
                  </h3>
                  {conversation.unread && <Badge variant="default" className="ml-2 h-2 w-2 p-0 rounded-full" />}
                </div>
                {conversation.product && (
                  <p className="text-xs text-muted-foreground mb-1 font-[family-name:var(--font-dm-sans)]">
                    Re: {conversation.product}
                  </p>
                )}
                <p className="text-sm text-muted-foreground line-clamp-2 font-[family-name:var(--font-dm-sans)]">
                  {conversation.lastMessage}
                </p>
                <p className="text-xs text-muted-foreground mt-1 font-[family-name:var(--font-dm-sans)]">
                  {conversation.timestamp}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
