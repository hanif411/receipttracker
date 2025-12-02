import { Card, CardContent } from "../ui/card";

function SpendingByCategory() {
  return (
    <div>
      <Card className="shadow-md border-gray-200">
        <CardContent className="pt-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Spending by Category
          </h3>
          <div className="space-y-4">
            {[
              {
                name: "Food & Dining",
                amount: 324.5,
                percentage: 35,
                color: "bg-blue-500",
              },
              {
                name: "Transportation",
                amount: 156.3,
                percentage: 17,
                color: "bg-green-500",
              },
              {
                name: "Shopping",
                amount: 278.9,
                percentage: 30,
                color: "bg-purple-500",
              },
              {
                name: "Entertainment",
                amount: 87.4,
                percentage: 9,
                color: "bg-yellow-500",
              },
              {
                name: "Bills & Utilities",
                amount: 120.0,
                percentage: 13,
                color: "bg-red-500",
              },
            ].map((category) => (
              <div key={category.name} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-700">{category.name}</span>
                  <span className="font-medium text-gray-900">
                    ${category.amount.toFixed(2)}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${category.color}`}
                    style={{ width: `${category.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default SpendingByCategory;
