'use client'

import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { useState, useMemo } from 'react'
import { Search, Filter } from 'lucide-react'

// Sample listings data
const sampleListings = [
  { id: '1', title: 'iPhone 15 Pro Max', price: '1299', location: 'New York, NY', views: 342, category: 'electronics' },
  { id: '2', title: 'Mountain Bike Trek', price: '450', location: 'San Francisco, CA', views: 128, category: 'sports' },
  { id: '3', title: 'Leather Sofa', price: '800', location: 'Austin, TX', views: 256, category: 'furniture' },
  { id: '4', title: 'Gaming PC Setup', price: '2500', location: 'Seattle, WA', views: 519, category: 'electronics' },
  { id: '5', title: 'Designer Handbag', price: '350', location: 'Los Angeles, CA', views: 412, category: 'fashion' },
  { id: '6', title: 'Toyota Camry 2018', price: '15000', location: 'Miami, FL', views: 892, category: 'vehicles' },
  { id: '7', title: 'Organic Cookbook', price: '35', location: 'Boston, MA', views: 89, category: 'books' },
  { id: '8', title: 'Vintage Desk', price: '250', location: 'Portland, OR', views: 203, category: 'furniture' },
]

const categories = [
  { id: 'all', name: 'All Categories' },
  { id: 'electronics', name: 'Electronics' },
  { id: 'vehicles', name: 'Vehicles' },
  { id: 'furniture', name: 'Furniture' },
  { id: 'fashion', name: 'Fashion' },
  { id: 'sports', name: 'Sports' },
  { id: 'books', name: 'Books' },
]

export default function BrowsePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const filteredListings = useMemo(() => {
    return sampleListings.filter((listing) => {
      const matchesSearch = listing.title.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategory === 'all' || listing.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [searchQuery, selectedCategory])

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Search and Filter Section */}
      <section className="border-b border-border bg-card py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-6">Browse Listings</h1>
          
          <div className="flex gap-3 mb-6">
            <Input
              placeholder="Search listings..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
            <Button>
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition ${
                  selectedCategory === cat.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Listings Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredListings.length > 0 ? (
            <div>
              <p className="text-sm text-muted-foreground mb-6">
                Showing {filteredListings.length} listing{filteredListings.length !== 1 ? 's' : ''}
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredListings.map((listing) => (
                  <Link key={listing.id} href={`/listing/${listing.id}`}>
                    <Card className="overflow-hidden hover:shadow-lg transition h-full cursor-pointer">
                      <div className="bg-muted h-40 flex items-center justify-center">
                        <span className="text-muted-foreground">Image</span>
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold truncate mb-2">{listing.title}</h3>
                        <p className="text-lg font-bold text-primary mb-2">${listing.price}</p>
                        <p className="text-sm text-muted-foreground mb-3">{listing.location}</p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>👁️ {listing.views} views</span>
                          <span className="capitalize text-primary font-medium">{listing.category}</span>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <Filter className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No listings found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
