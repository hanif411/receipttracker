// components/expenses/CategoryInsights.tsx
import { TrendingUp, PieChart } from 'lucide-react'
import { Card, CardContent } from '@/src/components/ui/card'
import { Progress } from '@/src/components/ui/progress'
import { Button } from '../ui/button'

export default function CategoryInsights() {
  const categories = [
    { name: 'Food & Dining', amount: 324.50, budget: 400, percentage: 81, color: 'bg-blue-500' },
    { name: 'Transportation', amount: 156.30, budget: 200, percentage: 78, color: 'bg-green-500' },
    { name: 'Shopping', amount: 278.90, budget: 300, percentage: 93, color: 'bg-purple-500' },
    { name: 'Entertainment', amount: 87.40, budget: 150, percentage: 58, color: 'bg-yellow-500' },
    { name: 'Bills & Utilities', amount: 120.00, budget: 120, percentage: 100, color: 'bg-red-500' },
  ]

  return (
    <Card className="border-gray-200 shadow-sm">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-semibold text-gray-900 flex items-center gap-2">
            <PieChart className="h-5 w-5 text-blue-500" />
            Category Insights
          </h3>
          <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
            View All
          </Button>
        </div>

        <div className="space-y-5">
          {categories.map((category) => (
            <div key={category.name} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">{category.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-gray-900">
                    ${category.amount.toFixed(2)}
                  </span>
                  <span className="text-xs text-gray-500">
                    / ${category.budget}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${category.color}`}
                    style={{ width: `${category.percentage}%` }}
                  />
                </div>
                <span className={`text-xs font-medium ${
                  category.percentage >= 90 ? 'text-red-600' : 
                  category.percentage >= 70 ? 'text-yellow-600' : 'text-green-600'
                }`}>
                  {category.percentage}%
                </span>
              </div>
              
              <div className="flex justify-between text-xs text-gray-500">
                <span>Spent: ${category.amount.toFixed(2)}</span>
                <span>Remaining: ${(category.budget - category.amount).toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Budget Utilization</p>
              <p className="text-2xl font-bold text-gray-900">81.4%</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-green-600 flex items-center gap-1">
                <TrendingUp className="h-4 w-4" />
                On Track
              </p>
              <p className="text-xs text-gray-500">$512.90 remaining</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}