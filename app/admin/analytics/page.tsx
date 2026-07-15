import { Card } from '@/components/ui/card'
import { TrendingUp, TrendingDown, Users, ShoppingCart } from 'lucide-react'

export default function AnalyticsPage() {
  const metrics = [
    { label: 'Platform Views (7d)', value: '45.2K', change: '+12.5%', icon: TrendingUp, positive: true },
    { label: 'New Listings (7d)', value: '328', change: '+8.2%', icon: ShoppingCart, positive: true },
    { label: 'New Users (7d)', value: '234', change: '-2.1%', icon: Users, positive: false },
    { label: 'Total Transactions', value: '1,247', change: '+25.3%', icon: TrendingUp, positive: true },
  ]

  const topCategories = [
    { category: 'Electronics', listings: 342, sales: 1250 },
    { category: 'Furniture', listings: 287, sales: 892 },
    { category: 'Fashion', listings: 256, sales: 1540 },
    { category: 'Sports', listings: 189, sales: 621 },
    { category: 'Books', listings: 143, sales: 456 },
  ]

  const revenueBreakdown = [
    { source: 'Listing Fees', percentage: 45, amount: '$11,000' },
    { source: 'Premium Features', percentage: 30, amount: '$7,350' },
    { source: 'Sponsored Listings', percentage: 15, amount: '$3,675' },
    { source: 'Marketplace Commission', percentage: 10, amount: '$2,450' },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Analytics</h1>
        <p className="text-muted-foreground">Platform insights and performance metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-4">
        {metrics.map((metric) => {
          const Icon = metric.icon
          return (
            <Card key={metric.label} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-muted-foreground">{metric.label}</h3>
                <Icon className={`w-5 h-5 ${metric.positive ? 'text-emerald-600' : 'text-destructive'}`} />
              </div>
              <div className="flex items-end justify-between">
                <div className="text-2xl font-bold">{metric.value}</div>
                <span className={`text-sm font-medium ${metric.positive ? 'text-emerald-600' : 'text-destructive'}`}>
                  {metric.change}
                </span>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Top Categories */}
      <div>
        <h2 className="text-xl font-bold mb-4">Top Categories</h2>
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left px-6 py-3 text-sm font-medium">Category</th>
                  <th className="text-left px-6 py-3 text-sm font-medium">Listings</th>
                  <th className="text-left px-6 py-3 text-sm font-medium">Sales</th>
                  <th className="text-left px-6 py-3 text-sm font-medium">Trend</th>
                </tr>
              </thead>
              <tbody>
                {topCategories.map((item, idx) => (
                  <tr key={idx} className="border-b border-border hover:bg-muted/50 transition">
                    <td className="px-6 py-4 text-sm font-medium">{item.category}</td>
                    <td className="px-6 py-4 text-sm">{item.listings}</td>
                    <td className="px-6 py-4 text-sm">${item.sales.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-12 h-4 bg-emerald-200 rounded-full" />
                        <span className="text-emerald-600 text-xs font-medium">↑ 12%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Revenue Breakdown */}
      <div>
        <h2 className="text-xl font-bold mb-4">Revenue Breakdown (Last 30 Days)</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="space-y-4">
              {revenueBreakdown.map((item, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{item.source}</span>
                    <span className="text-sm font-bold">{item.amount}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary rounded-full h-2"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{item.percentage}% of total</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">$24,475</div>
              <p className="text-muted-foreground mb-6">Total Platform Revenue</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monthly Average:</span>
                  <span className="font-medium">$8,158</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">30-Day Growth:</span>
                  <span className="font-medium text-emerald-600">+18.2%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Projected Next Month:</span>
                  <span className="font-medium">$9,651</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
