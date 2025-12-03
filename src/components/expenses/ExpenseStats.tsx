// components/expenses/ExpenseStats.tsx
import { TrendingUp, TrendingDown, DollarSign, CreditCard } from 'lucide-react'
import { Card, CardContent } from '@/src/components/ui/card'

export default function ExpenseStats() {
  const stats = [
    {
      title: 'Total This Month',
      value: '$987.10',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Average Daily',
      value: '$32.90',
      change: '+5.3%',
      trend: 'up',
      icon: TrendingUp,
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Transactions',
      value: '42',
      change: '+8.2%',
      trend: 'up',
      icon: CreditCard,
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Highest Category',
      value: 'Food & Dining',
      change: '35% of total',
      trend: 'down',
      icon: TrendingDown,
      color: 'from-orange-500 to-red-500',
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="border-gray-200 shadow-sm overflow-hidden">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color}`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <span className={`flex items-center text-sm font-medium ${
                stat.trend === 'up' ? 'text-green-600' : 'text-orange-600'
              }`}>
                {stat.trend === 'up' ? (
                  <TrendingUp className="h-4 w-4 mr-1" />
                ) : (
                  <TrendingDown className="h-4 w-4 mr-1" />
                )}
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900 mt-4">{stat.value}</p>
            <p className="text-gray-500 text-sm mt-1">{stat.title}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}