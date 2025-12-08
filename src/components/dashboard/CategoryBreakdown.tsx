
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardContent } from "@/src/components/ui/card";
type CategoryItem = {
  category_name: string;
  total_spent: number; 
  category_color: string;
};

type Props = {
  categories?: CategoryItem[]; 
  totalSpent?: number; 
};

export default function CategoryBreakdown({
  categories = [],
  totalSpent = 0,
}: Props) {
  const chartData = categories.map((c: CategoryItem) => ({
    name: c.category_name,
    color: c.category_color,
    value:
      totalSpent === 0
        ? 0
        : Number(((c.total_spent / totalSpent) * 100).toFixed(2)),
  }));
  if (!chartData || chartData.length === 0 || totalSpent === 0) {
    return (
      <Card className="border-gray-200 flex-1">
        <CardContent className="p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Category Breakdown
          </h3>
          <p className="text-center text-gray-500 mt-16">
            No expenses recorded in this period.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-gray-200 flex-1">
      <CardContent className="p-6">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Category Breakdown
          </h3>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-2">
          <div className="h-64 w-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value">
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value: number, name: string, props: any) => {
                    const originalCategory = categories.find(
                      (c) => c.category_name === props.payload.name
                    );
                    const total = originalCategory
                      ? originalCategory.total_spent
                      : 0;
                    const formattedTotal = total.toLocaleString("id-ID", {
                      style: "currency",
                      currency: "IDR",
                      minimumFractionDigits: 0,
                    });

                    return [
                      `${value}% (${formattedTotal})`,
                      originalCategory?.category_color || "Category",
                    ];
                  }}
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "6px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex-1 space-y-4">
            {chartData.map((category) => (
              <div
                key={category.name}
                className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  <span className="font-medium text-gray-900 w-10 mr-3">
                    {category.value}%
                  </span>
                  <span className="text-gray-700">{category.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
