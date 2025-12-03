"use client";
import { useEffect, useState } from "react";
import { Card, CardContent } from "../ui/card";
import { createClient } from "@/src/lib/supabase/client";
import { formatRupiah } from "@/src/utils/formatRupiah";

type CategoryChart = {
  category_name: string;
  total_spent: number;
  percentage: number;
  category_color: string;
};

function SpendingByCategory() {
  const supabase = createClient();
  const [chartData, setChartData] = useState<CategoryChart[]>([]);

  useEffect(() => {
    const loadSpend = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      const { data, error } = await supabase.rpc("get_category_analytics", {
        user_id_input: user.id,
      });

      const totalAll = data.reduce(
        (sum: number, item: any) => sum + Number(item.total_spent),
        0
      );

      const formatCategory: CategoryChart = data.map(
        (category: CategoryChart) => ({
          category_name: category.category_name,
          total_spent: category.total_spent,
          category_color: category.category_color,
          percentage:
            totalAll === 0
              ? 0
              : Number((category.total_spent / totalAll) * 100),
        })
      );

      setChartData(formatCategory as unknown as CategoryChart[]);
    };
    loadSpend();
  }, []);
  return (
    <div>
      <Card className="shadow-md border-gray-200">
        <CardContent className="pt-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Spending by Category
          </h3>
          <div className="space-y-4">
            {chartData.map((category) => (
              <div key={category.category_name} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-700">
                    {category.category_name}
                  </span>
                  <span className="font-medium text-gray-900">
                    {formatRupiah(category.total_spent)}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full`}
                    style={{
                      width: `${category.percentage}%`,
                      backgroundColor: category.category_color,
                    }}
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
