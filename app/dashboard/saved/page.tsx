'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { Heart, Trash2 } from 'lucide-react'
import { useState } from 'react'

export default function SavedItemsPage() {
  const [items, setItems] = useState([
    { id: '1', title: 'Sony WH-1000XM5 Headphones', category: 'Electronics', price: '$349', location: 'New York, NY', views: 156 },
    { id: '2', title: 'Vintage Leather Jacket', category: 'Fashion', price: '$120', location: 'Los Angeles, CA', views: 89 },
    { id: '3', title: 'MacBook Pro 16"', category: 'Electronics', price: '$1,899', location: 'San Francisco, CA', views: 234 },
    { id: '4', title: 'Framed Abstract Art', category: 'Home & Garden', price: '$85', location: 'Seattle, WA', views: 45 },
  ])

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Saved Items</h1>
        <p className="text-muted-foreground">{items.length} items saved</p>
      </div>

      {items.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-4">
          {items.map((item) => (
            <Card key={item.id} className="overflow-hidden hover:shadow-lg transition">
              <div className="bg-muted h-40 flex items-center justify-center relative">
                <span className="text-muted-foreground">Image</span>
                <button
                  onClick={() => removeItem(item.id)}
                  className="absolute top-2 right-2 bg-destructive/90 text-white p-2 rounded-full hover:bg-destructive transition"
                >
                  <Heart className="w-4 h-4 fill-current" />
                </button>
              </div>
              <div className="p-4">
                <div className="mb-3">
                  <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.category}</p>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-lg font-bold text-primary">{item.price}</p>
                    <p className="text-xs text-muted-foreground">{item.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{item.views}</p>
                    <p className="text-xs text-muted-foreground">views</p>
                  </div>
                </div>
                <Link href={`/listing/${item.id}`}>
                  <Button className="w-full">View Listing</Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-8 text-center">
          <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground mb-4">You haven&apos;t saved any items yet</p>
          <Link href="/browse">
            <Button>Start Browsing</Button>
          </Link>
        </Card>
      )}
    </div>
  )
}
