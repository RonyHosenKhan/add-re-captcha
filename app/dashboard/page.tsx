import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { Eye, DollarSign, MessageSquare, TrendingUp } from 'lucide-react'

export default function DashboardPage() {
  // Sample data
  const stats = [
    { label: 'Active Listings', value: '3', icon: TrendingUp, color: 'text-emerald-600' },
    { label: 'Total Views', value: '1,247', icon: Eye, color: 'text-blue-600' },
    { label: 'Unread Messages', value: '5', icon: MessageSquare, color: 'text-amber-600' },
    { label: 'Total Revenue', value: '$2,450', icon: DollarSign, color: 'text-green-600' },
  ]

  const recentListings = [
    { id: '1', title: 'iPhone 15 Pro Max', status: 'active', views: 342, price: '$1,299' },
    { id: '2', title: 'Mountain Bike Trek', status: 'active', views: 128, price: '$450' },
    { id: '3', title: 'Leather Sofa', status: 'sold', views: 256, price: '$800' },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Welcome back, John!</h1>
        <p className="text-muted-foreground">Here&apos;s an overview of your marketplace activity.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-muted-foreground">{stat.label}</h3>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
            </Card>
          )
        })}
      </div>

      {/* Recent Listings */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Recent Listings</h2>
          <Link href="/dashboard/listings">
            <Button variant="outline" size="sm">View All</Button>
          </Link>
        </div>
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left px-6 py-3 text-sm font-medium">Listing</th>
                  <th className="text-left px-6 py-3 text-sm font-medium">Status</th>
                  <th className="text-left px-6 py-3 text-sm font-medium">Views</th>
                  <th className="text-left px-6 py-3 text-sm font-medium">Price</th>
                  <th className="text-left px-6 py-3 text-sm font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentListings.map((listing) => (
                  <tr key={listing.id} className="border-b border-border hover:bg-muted/50 transition">
                    <td className="px-6 py-4 text-sm">{listing.title}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        listing.status === 'active'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {listing.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">{listing.views}</td>
                    <td className="px-6 py-4 text-sm font-medium">{listing.price}</td>
                    <td className="px-6 py-4 text-sm">
                      <Link href={`/listing/${listing.id}`}>
                        <Button variant="outline" size="sm">View</Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card className="p-6 border-2 border-dashed">
          <h3 className="font-semibold mb-2">Ready to post your first listing?</h3>
          <p className="text-sm text-muted-foreground mb-4">Share items with thousands of potential buyers in your area.</p>
          <Link href="/dashboard/new-listing">
            <Button>Post New Listing</Button>
          </Link>
        </Card>
        <Card className="p-6 border-2 border-dashed">
          <h3 className="font-semibold mb-2">Need help?</h3>
          <p className="text-sm text-muted-foreground mb-4">Check out our safety tips and guidelines for selling.</p>
          <Button variant="outline">Learn More</Button>
        </Card>
      </div>
    </div>
  )
}
