// components/dashboard/MonthlySummary.tsx
import { TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/src/components/ui/card";

export default function MonthlySummary() {
  const months = [
    { month: "Apr", amount: 1200 },
    { month: "May", amount: 1350 },
    { month: "Jun", amount: 1100 },
    { month: "Jul", amount: 1420 },
    { month: "Aug", amount: 1280 },
    { month: "Sep", amount: 987, current: true },
  ];

  const maxAmount = Math.max(...months.map((m) => m.amount));

  return (
    <Card className="border-gray-200">
      <CardContent className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-800">Monthly Trend</h3>
          <div className="flex items-center text-green-600 text-sm font-medium">
            <TrendingUp className="h-4 w-4 mr-1" />
            <span>18.5%</span>
          </div>
        </div>

        <div className="flex items-end justify-between h-48 mt-4">
          {months.map((item) => (
            <div key={item.month} className="flex flex-col items-center">
              <div className="text-xs text-gray-500 mb-2">{item.month}</div>
              <div
                className={`w-10 rounded-t-lg ${
                  item.current
                    ? "bg-gradient-to-t from-blue-500 to-purple-600"
                    : "bg-gradient-to-t from-gray-300 to-gray-400"
                }`}
                style={{ height: `${(item.amount / maxAmount) * 120}px` }}
              />
              <div className="mt-2 text-sm font-medium">
                ${item.amount % 1 === 0 ? item.amount : item.amount.toFixed(1)}K
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
