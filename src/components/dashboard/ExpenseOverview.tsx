// components/dashboard/ExpenseOverview.tsx
import { TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import { Card, CardContent } from "@/src/components/ui/card";
import { getDashboardStats } from "@/src/features/dashboard/dashboard";
import { useEffect, useState } from "react";
import { createClient } from "@/src/lib/supabase/client";
import { formatRupiah } from "@/src/utils/formatRupiah";
import { stat } from "fs";
import { getMonth } from "date-fns";

export default function ExpenseOverview() {
  const [stats, setStats] = useState<any>(null);
  const supabase = createClient();

  useEffect(() => {
    const loadData = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      const result = await getDashboardStats(user.id);
      setStats(result);
    };

    loadData();
  }, []);

  if (!stats) return null;
  const cards = [
    {
      title: "Total Spent",
      value: formatRupiah(stats.totalSpent),
      icon: DollarSign,
      color: "bg-blue-500",
    },
    {
      title: "Total Transactions",
      value: stats.totalTransactions,
      icon: TrendingDown,
      color: "bg-green-500",
    },
    {
      title: "Average Daily",
      value: formatRupiah(stats.avgDaily),
      icon: TrendingUp,
      color: "bg-purple-500",
    },
  ];

  const month = new Date().getMonth();

  const namaBulan = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];

  const thisMonth = namaBulan[month + 1];
  console.log(thisMonth);

  return (
    <Card className="shadow-lg border-gray-200 overflow-hidden">
      <CardContent className="p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {thisMonth} Overview
            </h2>
            <p className="text-gray-500">
              Your spending summary for this month
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cards.map((stat) => (
            <div
              key={stat.title}
              className="bg-gradient-to-br from-white to-gray-50 p-5 rounded-xl border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg ${stat.color} bg-opacity-10`}>
                  <stat.icon
                    className={`h-5 w-5 ${stat.color.replace("bg-", "text-")}`}
                  />
                </div>
              </div>
              <p className="text-gray-500 text-sm">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
