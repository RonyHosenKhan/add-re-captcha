import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

const categoryData = {
  electronics: {
    name: 'Electronics',
    icon: '📱',
    description: 'Computers, phones, tablets, and other electronic devices',
    listings: [
      { id: '1', title: 'iPhone 15 Pro Max', price: '1299', location: 'New York, NY', views: 342 },
      { id: '4', title: 'Gaming PC Setup', price: '2500', location: 'Seattle, WA', views: 519 },
    ],
  },
  vehicles: {
    name: 'Vehicles',
    icon: '🚗',
    description: 'Cars, trucks, motorcycles, and other vehicles',
    listings: [
      { id: '6', title: 'Toyota Camry 2018', price: '15000', location: 'Miami, FL', views: 892 },
    ],
  },
  furniture: {
    name: 'Furniture',
    icon: '🪑',
    description: 'Sofas, tables, chairs, and home furniture',
    listings: [
      { id: '3', title: 'Leather Sofa', price: '800', location: 'Austin, TX', views: 256 },
      { id: '8', title: 'Vintage Desk', price: '250', location: 'Portland, OR', views: 203 },
    ],
  },
  fashion: {
    name: 'Fashion',
    icon: '👗',
    description: 'Clothing, shoes, bags, and fashion accessories',
    listings: [
      { id: '5', title: 'Designer Handbag', price: '350', location: 'Los Angeles, CA', views: 412 },
    ],
  },
  sports: {
    name: 'Sports',
    icon: '⚽',
    description: 'Sports equipment, gear, and athletic wear',
    listings: [
      { id: '2', title: 'Mountain Bike Trek', price: '450', location: 'San Francisco, CA', views: 128 },
    ],
  },
  books: {
    name: 'Books',
    icon: '📚',
    description: 'Books, textbooks, and educational materials',
    listings: [
      { id: '7', title: 'Organic Cookbook', price: '35', location: 'Boston, MA', views: 89 },
    ],
  },
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = categoryData[slug as keyof typeof categoryData]

  if (!category) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h1 className="text-3xl font-bold mb-2">Category Not Found</h1>
          <p className="text-muted-foreground mb-6">We couldn&apos;t find the category you&apos;re looking for.</p>
          <Link href="/categories">
            <Button>Browse All Categories</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Category Header */}
      <section className="bg-gradient-to-br from-primary/10 via-transparent to-accent/10 py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl">{category.icon}</span>
            <div>
              <h1 className="text-4xl font-bold mb-2">{category.name}</h1>
              <p className="text-muted-foreground">{category.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Listings */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {category.listings.length > 0 ? (
            <div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold">Listings</h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    {category.listings.length} listing{category.listings.length !== 1 ? 's' : ''} found
                  </p>
                </div>
                <Link href={`/browse?category=${params.slug}`}>
                  <Button variant="outline">
                    View All
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.listings.map((listing) => (
                  <Link key={listing.id} href={`/listing/${listing.id}`}>
                    <Card className="overflow-hidden hover:shadow-lg transition h-full">
                      <div className="bg-muted h-40 flex items-center justify-center">
                        <span className="text-muted-foreground">Image</span>
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold truncate mb-2">{listing.title}</h3>
                        <p className="text-lg font-bold text-primary mb-2">${listing.price}</p>
                        <p className="text-sm text-muted-foreground mb-3">{listing.location}</p>
                        <div className="text-xs text-muted-foreground">
                          👁️ {listing.views} views
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-lg font-semibold mb-2">No listings yet</h3>
              <p className="text-muted-foreground mb-6">Check back soon for listings in this category</p>
              <Link href="/browse">
                <Button>Browse Other Categories</Button>
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
