'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { Edit, Trash2, Eye, DollarSign } from 'lucide-react'
import { useState } from 'react'

export default function MyListingsPage() {
  const [filter, setFilter] = useState<'all' | 'active' | 'sold'>('all')

  // Sample listings
  const listings = [
    { id: '1', title: 'iPhone 15 Pro Max', category: 'Electronics', status: 'active', views: 342, price: '$1,299', image: 'image' },
    { id: '2', title: 'Mountain Bike Trek', category: 'Sports', status: 'active', views: 128, price: '$450', image: 'image' },
    { id: '3', title: 'Leather Sofa', category: 'Furniture', status: 'sold', views: 256, price: '$800', image: 'image' },
    { id: '4', title: 'Gaming PC Setup', category: 'Electronics', status: 'active', views: 519, price: '$2,500', image: 'image' },
    { id: '5', title: 'Designer Handbag', category: 'Fashion', status: 'active', views: 87, price: '$350', image: 'image' },
    { id: '6', title: 'Vintage Desk', category: 'Furniture', status: 'sold', views: 193, price: '$250', image: 'image' },
  ]

  const filtered = filter === 'all' ? listings : listings.filter(l => l.status === filter)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-1">My Listings</h1>
          <p className="text-muted-foreground">{filtered.length} listings</p>
        </div>
        <Link href="/dashboard/new-listing">
          <Button>Post New Listing</Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        {(['all', 'active', 'sold'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              filter === f
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Listings Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((listing) => (
          <Card key={listing.id} className="overflow-hidden hover:shadow-lg transition">
            <div className="bg-muted h-40 flex items-center justify-center relative">
              <span className="text-muted-foreground">Image</span>
              <div className="absolute top-2 right-2 flex gap-2">
                {listing.status === 'active' && (
                  <span className="bg-emerald-500 text-white text-xs px-2 py-1 rounded">ACTIVE</span>
                )}
                {listing.status === 'sold' && (
                  <span className="bg-gray-400 text-white text-xs px-2 py-1 rounded">SOLD</span>
                )}
              </div>
            </div>
            <div className="p-4">
              <div className="mb-3">
                <h3 className="font-semibold text-lg mb-1">{listing.title}</h3>
                <p className="text-sm text-muted-foreground">{listing.category}</p>
              </div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    <span>{listing.views}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    <span>{listing.price}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Link href={`/listing/${listing.id}`} className="flex-1">
                  <Button variant="outline" size="sm" className="w-full">View</Button>
                </Link>
                <Button variant="outline" size="sm" className="px-3">
                  <Edit className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" className="px-3">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground mb-4">No {filter !== 'all' ? filter : ''} listings yet.</p>
          <Link href="/dashboard/new-listing">
            <Button>Post Your First Listing</Button>
          </Link>
        </Card>
      )}
    </div>
  )
}
