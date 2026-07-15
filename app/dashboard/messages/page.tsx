'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import { useState } from 'react'
import { Send, Search } from 'lucide-react'

export default function MessagesPage() {
  const [selectedId, setSelectedId] = useState('1')
  const [messageText, setMessageText] = useState('')

  // Sample conversations
  const conversations = [
    {
      id: '1',
      name: 'Sarah Johnson',
      preview: 'Is the iPhone still available?',
      timestamp: '2 min ago',
      unread: true,
      listing: 'iPhone 15 Pro Max',
    },
    {
      id: '2',
      name: 'Mike Chen',
      preview: 'Can you do $400 for the bike?',
      timestamp: '1 hour ago',
      unread: false,
      listing: 'Mountain Bike Trek',
    },
    {
      id: '3',
      name: 'Emily Davis',
      preview: 'When can I pick it up?',
      timestamp: '3 hours ago',
      unread: false,
      listing: 'Leather Sofa',
    },
  ]

  const messages = {
    '1': [
      { id: 'm1', sender: 'Sarah', text: 'Is the iPhone still available?', timestamp: '2 min ago' },
      { id: 'm2', sender: 'You', text: 'Yes! It\'s in great condition.', timestamp: '1 min ago' },
      { id: 'm3', sender: 'Sarah', text: 'What\'s the lowest price?', timestamp: 'Now' },
    ],
    '2': [
      { id: 'm1', sender: 'Mike', text: 'Can you do $400 for the bike?', timestamp: '1 hour ago' },
      { id: 'm2', sender: 'You', text: 'I\'m looking for $450. It\'s in excellent condition.', timestamp: '58 min ago' },
    ],
    '3': [
      { id: 'm1', sender: 'Emily', text: 'When can I pick it up?', timestamp: '3 hours ago' },
      { id: 'm2', sender: 'You', text: 'Available this weekend', timestamp: '2 hours ago' },
    ],
  }

  const selectedConv = conversations.find(c => c.id === selectedId)
  const selectedMessages = messages[selectedId as keyof typeof messages] || []

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (messageText.trim()) {
      console.log('Sending:', messageText)
      setMessageText('')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Messages</h1>
        <p className="text-muted-foreground">Connect with buyers and sellers</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4 h-screen max-h-[500px]">
        {/* Conversations List */}
        <div className="md:col-span-1 border border-border rounded-lg overflow-hidden flex flex-col">
          <div className="p-4 border-b border-border">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search conversations..." className="pl-10" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelectedId(conv.id)}
                className={`w-full text-left p-4 border-b border-border hover:bg-muted transition ${
                  selectedId === conv.id ? 'bg-muted' : ''
                }`}
              >
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-semibold">{conv.name}</h3>
                  <span className="text-xs text-muted-foreground">{conv.timestamp}</span>
                </div>
                <p className="text-sm text-muted-foreground truncate">{conv.preview}</p>
                {conv.unread && (
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="md:col-span-2 border border-border rounded-lg overflow-hidden flex flex-col">
          {selectedConv ? (
            <>
              {/* Header */}
              <div className="p-4 border-b border-border bg-card">
                <h3 className="font-semibold">{selectedConv.name}</h3>
                <Link href={`/dashboard/listings`} className="text-xs text-primary hover:underline">
                  About {selectedConv.listing}
                </Link>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {selectedMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'You' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-xs px-4 py-2 rounded-lg ${
                      msg.sender === 'You'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    }`}>
                      <p className="text-sm">{msg.text}</p>
                      <span className="text-xs opacity-70">{msg.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="p-4 border-t border-border">
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <Input
                    placeholder="Type a message..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                  />
                  <Button type="submit" size="icon">
                    <Send className="w-4 h-4" />
                  </Button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              Select a conversation to start messaging
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
