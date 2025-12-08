"use client";
import { useEffect, useState } from "react";
import { Card, CardContent } from "../ui/card";
import { getDashboardStats } from "@/src/features/dashboard/dashboard";
import { createClient } from "@/src/lib/supabase/client";
import { formatRupiah } from "@/src/utils/formatRupiah";
import { PieChart } from "lucide-react";
import { Button } from "../ui/button";

type CategoryChart = {
  name: string;
  value: number;
  total_spent: number;
  color: string;
};

function SpendingByCategory() {
  const supabase = createClient();
  const [chartData, setChartData] = useState<
    {
      category_name: string;
      total_spent: number;
      percentage: number;
      category_color: string;
    }[]
  >([]);

  useEffect(() => {
    const loadSpend = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      // Ambil dari dashboard stats
      const stats = await getDashboardStats(user.id);
      if (!stats) return;

      const categories = stats.categories;
      const totalSpent = stats.totalSpent;

      const formatted = categories.map((c: any) => ({
        category_name: c.name,
        total_spent: c.total_spent,
        category_color: c.color,
        percentage:
          totalSpent === 0
            ? 0
            : Number(((c.total_spent / totalSpent) * 100).toFixed(2)),
      }));

      setChartData(formatted);
    };

    loadSpend();
  }, []);

  return (
    <div className="h-64">
      <Card className="shadow-md border-gray-200 ">
        <CardContent className="pt-6">
          <div className="items-center justify-between mb-2">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <PieChart className="h-5 w-5 text-blue-500" />
              Category Insights
            </h3>
            <div className="">
              <Button
                variant="ghost"
                size="sm"
                className="text-blue-600 hover:text-blue-700 text-right">
                This Month
              </Button>
            </div>
          </div>
          <div className="space-y-4">
            {chartData.map((category) => (
              <div key={category.category_name} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-700">
                    {category.category_name}
                  </span>
                  <span className="font-bold text-gray-900">
                    {formatRupiah(category.total_spent)}
                  </span>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full"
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
