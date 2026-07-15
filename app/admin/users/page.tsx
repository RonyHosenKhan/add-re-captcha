'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { useState } from 'react'
import { Search, Ban, AlertCircle } from 'lucide-react'

export default function AdminUsersPage() {
  const [filter, setFilter] = useState<'all' | 'flagged' | 'warning'>('all')
  const [searchTerm, setSearchTerm] = useState('')

  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', listings: 3, reports: 0, status: 'active', joined: '2024-01-15' },
    { id: 2, name: 'user_123', email: 'user123@example.com', listings: 8, reports: 4, status: 'flagged', joined: '2023-11-20' },
    { id: 3, name: 'seller_999', email: 'seller999@example.com', listings: 15, reports: 2, status: 'warning', joined: '2023-09-10' },
    { id: 4, name: 'buyer_456', email: 'buyer456@example.com', listings: 0, reports: 3, status: 'flagged', joined: '2024-02-01' },
    { id: 5, name: 'Jane Smith', email: 'jane@example.com', listings: 5, reports: 0, status: 'active', joined: '2023-12-05' },
    { id: 6, name: 'market_pro', email: 'marketpro@example.com', listings: 42, reports: 1, status: 'active', joined: '2023-08-01' },
  ]

  const filtered = users.filter(user => {
    const matchesFilter = filter === 'all' || user.status === filter
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'flagged':
        return 'bg-destructive/10 text-destructive'
      case 'warning':
        return 'bg-amber-100 text-amber-800'
      default:
        return 'bg-emerald-100 text-emerald-800'
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">User Management</h1>
        <p className="text-muted-foreground">Monitor users and manage suspicious accounts</p>
      </div>

      {/* Search & Filter */}
      <div className="flex gap-4 flex-col sm:flex-row">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          {(['all', 'flagged', 'warning'] as const).map((f) => (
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
      </div>

      {/* Users Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-6 py-3 text-sm font-medium">User</th>
                <th className="text-left px-6 py-3 text-sm font-medium">Email</th>
                <th className="text-left px-6 py-3 text-sm font-medium">Listings</th>
                <th className="text-left px-6 py-3 text-sm font-medium">Reports</th>
                <th className="text-left px-6 py-3 text-sm font-medium">Status</th>
                <th className="text-left px-6 py-3 text-sm font-medium">Joined</th>
                <th className="text-left px-6 py-3 text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => (
                <tr key={user.id} className="border-b border-border hover:bg-muted/50 transition">
                  <td className="px-6 py-4 text-sm font-medium">{user.name}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{user.email}</td>
                  <td className="px-6 py-4 text-sm">{user.listings}</td>
                  <td className="px-6 py-4 text-sm">{user.reports}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(user.status)}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{user.joined}</td>
                  <td className="px-6 py-4 text-sm space-x-2">
                    {user.status === 'flagged' ? (
                      <Button variant="destructive" size="sm" className="gap-2">
                        <Ban className="w-4 h-4" />
                        Ban
                      </Button>
                    ) : (
                      <Button variant="outline" size="sm" className="gap-2">
                        <AlertCircle className="w-4 h-4" />
                        Review
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {filtered.length === 0 && (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">No users found matching your criteria</p>
        </Card>
      )}

      {/* Stats Footer */}
      <Card className="p-6 grid md:grid-cols-4 gap-4">
        <div>
          <p className="text-muted-foreground text-sm">Total Users</p>
          <p className="text-2xl font-bold">{users.length}</p>
        </div>
        <div>
          <p className="text-muted-foreground text-sm">Flagged Accounts</p>
          <p className="text-2xl font-bold text-destructive">{users.filter(u => u.status === 'flagged').length}</p>
        </div>
        <div>
          <p className="text-muted-foreground text-sm">Warnings</p>
          <p className="text-2xl font-bold text-amber-600">{users.filter(u => u.status === 'warning').length}</p>
        </div>
        <div>
          <p className="text-muted-foreground text-sm">Total Listings</p>
          <p className="text-2xl font-bold">{users.reduce((sum, u) => sum + u.listings, 0)}</p>
        </div>
      </Card>
    </div>
  )
}
