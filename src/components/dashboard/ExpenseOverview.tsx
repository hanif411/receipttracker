// components/dashboard/ExpenseOverview.tsx
import { TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import { Card, CardContent } from "@/src/components/ui/card";

export default function ExpenseOverview() {
  const stats = [
    {
      title: "Total Spent",
      value: "$987.10",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      color: "bg-blue-500",
    },
    {
      title: "Budget Remaining",
      value: "$512.90",
      change: "-8.2%",
      trend: "down",
      icon: TrendingDown,
      color: "bg-green-500",
    },
    {
      title: "Average Daily",
      value: "$32.90",
      change: "+5.3%",
      trend: "up",
      icon: TrendingUp,
      color: "bg-purple-500",
    },
  ];

  return (
    <Card className="shadow-lg border-gray-200 overflow-hidden">
      <CardContent className="p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              September Overview
            </h2>
            <p className="text-gray-500">
              Your spending summary for this month
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Monthly Budget</p>
            <p className="text-xl font-bold text-gray-900">$1,500.00</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="bg-gradient-to-br from-white to-gray-50 p-5 rounded-xl border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg ${stat.color} bg-opacity-10`}>
                  <stat.icon
                    className={`h-5 w-5 ${stat.color.replace("bg-", "text-")}`}
                  />
                </div>
                <span
                  className={`flex items-center text-sm font-medium ${
                    stat.trend === "up" ? "text-green-600" : "text-red-600"
                  }`}>
                  {stat.trend === "up" ? (
                    <TrendingUp className="h-4 w-4 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 mr-1" />
                  )}
                  {stat.change}
                </span>
              </div>
              <p className="text-gray-500 text-sm">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="mt-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Budget Usage: 65.8%</span>
            <span>$987.10 / $1,500.00</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full"
              style={{ width: "65.8%" }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
