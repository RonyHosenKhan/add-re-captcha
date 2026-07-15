import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { TrendingUp, AlertCircle, Users, DollarSign } from 'lucide-react'

export default function AdminDashboard() {
  const stats = [
    { label: 'Total Listings', value: '1,247', icon: TrendingUp, color: 'text-blue-600' },
    { label: 'Flagged Items', value: '12', icon: AlertCircle, color: 'text-destructive' },
    { label: 'Active Users', value: '3,456', icon: Users, color: 'text-emerald-600' },
    { label: 'Platform Revenue', value: '$24,580', icon: DollarSign, color: 'text-amber-600' },
  ]

  const recentReports = [
    { id: 1, listing: 'Fake iPhone', reason: 'Suspected fraud', status: 'pending', reports: 5 },
    { id: 2, listing: 'Used Car Ad', reason: 'Inappropriate content', status: 'reviewing', reports: 3 },
    { id: 3, listing: 'Luxury Watch', reason: 'Counterfeit concern', status: 'pending', reports: 2 },
  ]

  const suspiciousUsers = [
    { id: 1, name: 'user_123', listings: 8, reports: 4, status: 'flagged' },
    { id: 2, name: 'seller_999', listings: 15, reports: 2, status: 'warning' },
    { id: 3, name: 'buyer_456', listings: 0, reports: 3, status: 'flagged' },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">Monitor platform health and manage moderation</p>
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

      {/* Recent Reports */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Recent Reports</h2>
          <Link href="/admin/moderation">
            <Button variant="outline" size="sm">View All</Button>
          </Link>
        </div>
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left px-6 py-3 text-sm font-medium">Listing</th>
                  <th className="text-left px-6 py-3 text-sm font-medium">Reason</th>
                  <th className="text-left px-6 py-3 text-sm font-medium">Reports</th>
                  <th className="text-left px-6 py-3 text-sm font-medium">Status</th>
                  <th className="text-left px-6 py-3 text-sm font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentReports.map((report) => (
                  <tr key={report.id} className="border-b border-border hover:bg-muted/50 transition">
                    <td className="px-6 py-4 text-sm font-medium">{report.listing}</td>
                    <td className="px-6 py-4 text-sm">{report.reason}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className="bg-destructive/10 text-destructive px-2 py-1 rounded text-xs font-medium">
                        {report.reports}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        report.status === 'pending'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {report.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <Button variant="outline" size="sm">Review</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Suspicious Users */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Suspicious Users</h2>
          <Link href="/admin/users">
            <Button variant="outline" size="sm">View All</Button>
          </Link>
        </div>
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left px-6 py-3 text-sm font-medium">Username</th>
                  <th className="text-left px-6 py-3 text-sm font-medium">Listings</th>
                  <th className="text-left px-6 py-3 text-sm font-medium">Reports</th>
                  <th className="text-left px-6 py-3 text-sm font-medium">Status</th>
                  <th className="text-left px-6 py-3 text-sm font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {suspiciousUsers.map((user) => (
                  <tr key={user.id} className="border-b border-border hover:bg-muted/50 transition">
                    <td className="px-6 py-4 text-sm font-medium">{user.name}</td>
                    <td className="px-6 py-4 text-sm">{user.listings}</td>
                    <td className="px-6 py-4 text-sm">{user.reports}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        user.status === 'flagged'
                          ? 'bg-destructive/10 text-destructive'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <Button variant="outline" size="sm">Investigate</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  )
}
