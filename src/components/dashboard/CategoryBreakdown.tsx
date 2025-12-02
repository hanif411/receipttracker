"use client";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardContent } from "@/src/components/ui/card";
import { createClient } from "@/src/lib/supabase/client";
import { useEffect, useState } from "react";

type CategoryChart = {
  name: string;
  value: number;
  color: string;
};

export default function CategoryBreakdown() {
  const [chartData, setChartData] = useState<CategoryChart[]>([]);
  const supabase = createClient();

  useEffect(() => {
    const loadData = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      const { data, error } = await supabase.rpc("get_category_analytics", {
        user_id_input: user.id,
      });

      console.log("RPC RESULT: ", data);

      if (error) {
        console.log(error);
        return;
      }

      const totalAll = data.reduce(
        (sum: number, item: any) => sum + Number(item.total_spent),
        0
      );

      const formatted = data.map((item: any) => ({
        name: item.category_name,
        value:
          totalAll === 0
            ? 0
            : Number(((item.total_spent / totalAll) * 100).toFixed(2)),
        color: item.category_color,
      }));

      setChartData(formatted);
    };

    loadData();
  }, []);

  return (
    <Card className="border-gray-200">
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">
          Category Breakdown
        </h3>

        <div className="flex flex-col lg:flex-row items-center gap-8">
          {/* Pie Chart */}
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
                  formatter={(value) => [`${value}%`, "Percentage"]}
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "6px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend + Percent Bars */}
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
                  <span className="text-gray-700">{category.name}</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full"
                      style={{
                        width: `${category.value}%`,
                        backgroundColor: category.color,
                      }}
                    />
                  </div>

                  <span className="font-medium text-gray-900 w-10">
                    {category.value}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
