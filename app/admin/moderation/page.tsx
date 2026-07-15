'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useState } from 'react'
import { Eye, Trash2, AlertCircle } from 'lucide-react'

export default function ModerationPage() {
  const [selectedReport, setSelectedReport] = useState(1)

  const reports = [
    {
      id: 1,
      listing: 'Fake iPhone 15 Pro',
      seller: 'user_123',
      reason: 'Suspected fraud - Stock photos used',
      reports: 8,
      reported_by: ['user_456', 'user_789', 'user_012'],
      status: 'pending',
      date: '2 hours ago',
      description: 'Multiple reports indicate this listing uses generic stock photos not matching the product description.',
    },
    {
      id: 2,
      listing: 'Explicit Content Ad',
      seller: 'seller_999',
      reason: 'Inappropriate content',
      reports: 5,
      reported_by: ['user_111', 'user_222'],
      status: 'reviewing',
      date: '4 hours ago',
      description: 'Listing contains inappropriate and explicit material violating community guidelines.',
    },
    {
      id: 3,
      listing: 'Counterfeit Designer Bag',
      seller: 'buyer_456',
      reason: 'Counterfeit concern',
      reports: 3,
      reported_by: ['user_333'],
      status: 'pending',
      date: '1 day ago',
      description: 'Community members suspect this is a counterfeit luxury item being sold as authentic.',
    },
    {
      id: 4,
      listing: 'Dangerous Item Sale',
      seller: 'seller_555',
      reason: 'Safety violation',
      reports: 6,
      reported_by: ['user_444', 'user_555'],
      status: 'urgent',
      date: '30 minutes ago',
      description: 'Listing selling items that violate safety regulations and marketplace policies.',
    },
  ]

  const selected = reports.find(r => r.id === selectedReport)

  const handleApprove = () => {
    console.log('Approved report:', selectedReport)
  }

  const handleRemove = () => {
    console.log('Removed listing:', selectedReport)
  }

  const handleWarn = () => {
    console.log('Warned user:', selectedReport)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Moderation Panel</h1>
        <p className="text-muted-foreground">Review flagged listings and user reports</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Reports List */}
        <div className="md:col-span-1 space-y-3">
          <h3 className="font-semibold mb-4">Flagged Listings ({reports.length})</h3>
          {reports.map((report) => (
            <button
              key={report.id}
              onClick={() => setSelectedReport(report.id)}
              className={`w-full text-left p-4 rounded-lg border transition ${
                selectedReport === report.id
                  ? 'border-primary bg-primary/10'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-sm truncate">{report.listing}</h4>
                <span className={`text-xs px-2 py-1 rounded font-medium ${
                  report.status === 'urgent'
                    ? 'bg-destructive/20 text-destructive'
                    : report.status === 'reviewing'
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-amber-100 text-amber-800'
                }`}>
                  {report.status}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mb-2">{report.reason}</p>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{report.reports} reports</span>
                <span className="text-muted-foreground">{report.date}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Report Details */}
        <div className="md:col-span-2">
          {selected && (
            <Card className="p-6 space-y-6">
              {/* Header */}
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold">{selected.listing}</h2>
                    <p className="text-muted-foreground">by {selected.seller}</p>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-sm font-bold ${
                    selected.status === 'urgent'
                      ? 'bg-destructive/20 text-destructive'
                      : selected.status === 'reviewing'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {selected.status.toUpperCase()}
                  </span>
                </div>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="font-semibold mb-2 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    {selected.reason}
                  </p>
                  <p className="text-sm text-muted-foreground">{selected.description}</p>
                </div>
              </div>

              {/* Reports */}
              <div>
                <h3 className="font-semibold mb-3">User Reports ({selected.reports})</h3>
                <div className="space-y-2">
                  {selected.reported_by.map((user, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2 bg-muted rounded">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold">
                        {user.charAt(5)}
                      </div>
                      <span className="text-sm">{user}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
                <Button
                  variant="outline"
                  className="gap-2"
                  onClick={handleApprove}
                >
                  <Eye className="w-4 h-4" />
                  Approve
                </Button>
                <Button
                  variant="outline"
                  className="gap-2"
                  onClick={handleWarn}
                >
                  <AlertCircle className="w-4 h-4" />
                  Warn User
                </Button>
                <Button
                  variant="destructive"
                  className="gap-2"
                  onClick={handleRemove}
                >
                  <Trash2 className="w-4 h-4" />
                  Remove
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
