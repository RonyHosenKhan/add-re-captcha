'use client'

import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { useState } from 'react'
import { Heart, Share2, Flag, MessageSquare, Clock, MapPin } from 'lucide-react'

// Sample listing data
const sampleListing = {
  id: '1',
  title: 'iPhone 15 Pro Max',
  price: 1299,
  location: 'New York, NY',
  category: 'Electronics',
  views: 342,
  createdAt: '2 days ago',
  description: `Brand new iPhone 15 Pro Max, sealed in original box. Never opened or used. 
  
Features:
- 6.7-inch Super Retina XDR display
- A17 Pro chip with 6-core CPU
- Advanced dual-camera system
- Titanium design
- Action button
- All accessories included
- Original packaging and warranty

Reason for selling: Got as a gift but already have one.

Asking $1299, firm price. No trades. Cash only.

Contact me for more details or to schedule a viewing.`,
  seller: {
    name: 'John Smith',
    rating: 4.8,
    reviews: 24,
    responseTime: '< 1 hour',
    isMember: true,
    memberSince: '2 years',
  },
  images: [
    { id: '1', url: '/image1.jpg' },
    { id: '2', url: '/image2.jpg' },
    { id: '3', url: '/image3.jpg' },
  ],
}

export default function ListingPage({ params }: { params: { id: string } }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [isSaved, setIsSaved] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Images and Details */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="mb-8">
              <div className="bg-muted h-96 rounded-lg overflow-hidden mb-4 flex items-center justify-center">
                <span className="text-muted-foreground">Listing Image</span>
              </div>
              {sampleListing.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto">
                  {sampleListing.images.map((img, idx) => (
                    <button
                      key={img.id}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`w-20 h-20 rounded-lg flex-shrink-0 flex items-center justify-center transition ${
                        activeImageIndex === idx
                          ? 'border-2 border-primary'
                          : 'border border-border hover:border-primary'
                      }`}
                    >
                      <span className="text-xs text-muted-foreground">Img {idx + 1}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Listing Details */}
            <Card className="p-6 mb-8">
              <h1 className="text-3xl font-bold mb-4">{sampleListing.title}</h1>
              
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 pb-6 border-b border-border">
                <div>
                  <p className="text-4xl font-bold text-primary mb-2">${sampleListing.price}</p>
                  <div className="flex gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {sampleListing.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {sampleListing.createdAt}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2 mt-4 sm:mt-0">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setIsSaved(!isSaved)}
                    className={isSaved ? 'border-accent text-accent' : ''}
                  >
                    <Heart className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Share2 className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Flag className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-3">Description</h2>
                <p className="text-foreground whitespace-pre-line leading-relaxed">{sampleListing.description}</p>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-border">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Category</p>
                  <p className="font-medium">{sampleListing.category}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Views</p>
                  <p className="font-medium">{sampleListing.views}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Column - Seller Info and CTA */}
          <div>
            {/* Seller Card */}
            <Card className="p-6 mb-6 sticky top-24">
              <h3 className="text-lg font-semibold mb-4">Seller Information</h3>
              
              <div className="mb-6 pb-6 border-b border-border">
                <p className="font-semibold mb-2">{sampleListing.seller.name}</p>
                <div className="flex items-center gap-1 mb-2">
                  <span className="text-sm">⭐ {sampleListing.seller.rating}</span>
                  <span className="text-xs text-muted-foreground">({sampleListing.seller.reviews} reviews)</span>
                </div>
                {sampleListing.seller.isMember && (
                  <p className="text-xs text-primary font-medium">✓ Member for {sampleListing.seller.memberSince}</p>
                )}
              </div>

              <div className="space-y-2 mb-6 text-sm">
                <p className="text-muted-foreground">
                  <span className="font-medium text-foreground">Response time:</span> {sampleListing.seller.responseTime}
                </p>
              </div>

              <div className="space-y-2">
                <Link href="/sign-in">
                  <Button className="w-full">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Message Seller
                  </Button>
                </Link>
                <Button variant="outline" className="w-full">
                  View Profile
                </Button>
              </div>
            </Card>

            {/* Safety Tips */}
            <Card className="p-4 bg-muted/50 border-accent/20">
              <h4 className="font-semibold text-sm mb-3">Safety Tips</h4>
              <ul className="text-xs text-muted-foreground space-y-2">
                <li>✓ Meet in a safe public place</li>
                <li>✓ Check the item before paying</li>
                <li>✓ Pay only after confirming</li>
                <li>✓ Use secure payment methods</li>
              </ul>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
