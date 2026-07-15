import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import Image from 'next/image'
import { Search, TrendingUp, Shield, Clock } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Buy & Sell Anything | Bikroy Marketplace',
  description: 'Bikroy is your trusted local marketplace. Browse and sell electronics, furniture, vehicles, fashion and more. Thousands of listings updated daily.',
  openGraph: {
    title: 'Buy & Sell Anything | Bikroy Marketplace',
    description: 'Your local marketplace for buying and selling anything safely. Join thousands of users on Bikroy today.',
    type: 'website',
  },
}

// Sample categories for now
const sampleCategories = [
  { id: 'cat-1', name: 'Electronics', slug: 'electronics', icon: '📱' },
  { id: 'cat-2', name: 'Vehicles', slug: 'vehicles', icon: '🚗' },
  { id: 'cat-3', name: 'Furniture', slug: 'furniture', icon: '🪑' },
  { id: 'cat-4', name: 'Fashion', slug: 'fashion', icon: '👗' },
  { id: 'cat-5', name: 'Sports', slug: 'sports', icon: '⚽' },
  { id: 'cat-6', name: 'Books', slug: 'books', icon: '📚' },
]

// Sample featured listings
const sampleListings = [
  { id: '1', title: 'iPhone 15 Pro Max', price: '1299', location: 'New York, NY', views: 342, image: '/images/iphone-15-pro.png' },
  { id: '2', title: 'Mountain Bike Trek', price: '450', location: 'San Francisco, CA', views: 128, image: '/images/mountain-bike.png' },
  { id: '3', title: 'Leather Sofa', price: '800', location: 'Austin, TX', views: 256, image: '/images/leather-sofa.png' },
  { id: '4', title: 'Gaming PC Setup', price: '2500', location: 'Seattle, WA', views: 519, image: '/images/gaming-pc.png' },
]

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Bikroy',
    description: 'The leading local marketplace for buying and selling anything - from electronics to furniture, vehicles to fashion',
    url: 'https://bikroy.com',
    telephone: '+1-800-BIKROY',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'US',
    },
    sameAs: [
      'https://www.facebook.com/bikroy',
      'https://www.twitter.com/bikroy',
      'https://www.instagram.com/bikroy',
    ],
  }

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-balance mb-6">
              <span className="bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
                Buy & Sell
              </span>
              {' '}Anything Locally
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Welcome to Bikroy - the trusted marketplace for buying and selling in your community. Find incredible deals on everything you need.
            </p>

            <div className="flex gap-3 max-w-md mx-auto">
              <Input
                placeholder="Search listings..."
                className="bg-card border-input"
              />
              <Button size="lg">
                <Search className="w-4 h-4 mr-2" />
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex gap-4">
              <TrendingUp className="w-8 h-8 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Trending Deals</h3>
                <p className="text-sm text-muted-foreground">Discover popular items trending in your area</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Shield className="w-8 h-8 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Safe & Secure</h3>
                <p className="text-sm text-muted-foreground">Verified users and secure transactions</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock className="w-8 h-8 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Fast Messaging</h3>
                <p className="text-sm text-muted-foreground">Connect instantly with buyers and sellers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Browse Categories</h2>
            <Link href="/categories" className="text-primary hover:underline text-sm">
              View all
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {sampleCategories.map((cat) => (
              <Link key={cat.id} href={`/category/${cat.slug}`}>
                <Card className="p-4 text-center hover:border-primary transition cursor-pointer h-full flex flex-col items-center justify-center">
                  <span className="text-2xl mb-2">{cat.icon}</span>
                  <span className="text-sm font-medium truncate">{cat.name}</span>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Featured Listings</h2>
            <Link href="/browse" className="text-primary hover:underline text-sm">
              View all
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sampleListings.map((listing) => (
              <Link key={listing.id} href={`/listing/${listing.id}`}>
                <Card className="overflow-hidden hover:shadow-lg transition h-full">
                  <div className="relative w-full h-48 bg-muted overflow-hidden">
                    <Image
                      src={listing.image}
                      alt={listing.title}
                      fill
                      className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute top-2 right-2 bg-accent text-accent-foreground text-xs font-bold px-2 py-1 rounded">
                      FEATURED
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold truncate mb-2">{listing.title}</h3>
                    <p className="text-lg font-bold text-primary mb-2">
                      ${listing.price}
                    </p>
                    <p className="text-sm text-muted-foreground mb-3">{listing.location}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>👁️ {listing.views} views</span>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary/10 to-accent/10 py-16 border-t border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to list an item?</h2>
          <p className="text-muted-foreground mb-6">
            Reach thousands of buyers in your community. It&apos;s free and easy to get started.
          </p>
          <Link href="/sign-up">
            <Button size="lg">
              Post Your First Listing
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold mb-4">About</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground">About Us</Link></li>
                <li><Link href="#" className="hover:text-foreground">Blog</Link></li>
                <li><Link href="#" className="hover:text-foreground">Press</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Help</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground">Help Center</Link></li>
                <li><Link href="#" className="hover:text-foreground">Safety Tips</Link></li>
                <li><Link href="#" className="hover:text-foreground">Contact Us</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Community</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground">Guidelines</Link></li>
                <li><Link href="#" className="hover:text-foreground">Forum</Link></li>
                <li><Link href="#" className="hover:text-foreground">Events</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground">Privacy</Link></li>
                <li><Link href="#" className="hover:text-foreground">Terms</Link></li>
                <li><Link href="#" className="hover:text-foreground">Cookies</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Bikroy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
