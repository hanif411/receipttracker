"use client";
import DashboardHeader from "@/src/components/dashboard/DashboardHeader";
import ExpenseList from "@/src/components/dashboard/ExpenseList";
import CategoryBreakdown from "@/src/components/dashboard/CategoryBreakdown";
import DateRangePickerPopover from "@/src/components/common/DateRangePickerPopover";
import { useEffect, useState, useCallback } from "react";
import { DateRange } from "react-day-picker";
import ExpenseStats from "@/src/components/expenses/ExpenseStats";
import { createClient } from "@/src/lib/supabase/client";
import { groupByMonth } from "@/src/utils/GroupTotalByMonth";
import ExpenseLineChart from "@/src/components/dashboard/ExpenseLineChart";
import { getDashboardStats } from "@/src/features/dashboard/dashboard";

export default function DashboardPage() {
  const [dateRange, setDateRange] = useState<DateRange>();
  const [chartData, setChartData] = useState<any[]>([]);
  const [statsData, setStatsData] = useState<any>(null);
  const [categoryData, setCategoryData] = useState<any[]>([]);

  const supabase = createClient();
  const [userId, setUserId] = useState<string | null>(null);

  const fetchExpenseForChart = useCallback(
    async (from?: Date, to?: Date) => {
      let query = supabase
        .from("expenses")
        .select("date,total_amount")
        .order("date", { ascending: true });

      if (from && to) {
        query = query
          .gte("date", from.toISOString().split("T")[0])
          .lte("date", to.toISOString().split("T")[0]);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
    [supabase]
  );
  const fetchDataForDashboard = useCallback(
    async (from?: Date, to?: Date) => {
      if (!userId) return;

      const statsResult = await getDashboardStats(userId, {
        from,
        to,
      } as DateRange);
      setStatsData(statsResult);
      const start_date = from ? from.toISOString().split("T")[0] : null;
      const end_date = to ? to.toISOString().split("T")[0] : null;

      const { data: categories, error: catError } = await supabase.rpc(
        "get_category_analytics",
        {
          user_id_input: userId,
          start_date: start_date,
          end_date: end_date,
        }
      );

      if (catError) {
        console.error("Error fetching categories:", catError);
      } else {
        setCategoryData(categories || []);
      }
    },
    [supabase, userId]
  );

  useEffect(() => {
    const loadUser = async () => {
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        setUserId(data.user.id);
      }
    };
    loadUser();
  }, [supabase]);

  useEffect(() => {
    if (!userId) return;

    const loadData = async () => {
      try {
        const rows = await fetchExpenseForChart(dateRange?.from, dateRange?.to);
        const grouped = groupByMonth(rows || []);
        setChartData(grouped);

        await fetchDataForDashboard(dateRange?.from, dateRange?.to);
      } catch (err) {
        console.error(err);
      }
    };

    loadData();
  }, [dateRange, userId, fetchExpenseForChart, fetchDataForDashboard]);
  if (!userId) {
    return <p className="text-center p-8">Loading data...</p>;
  }
  return (
    <div className="min-h-screen bg-gradient-to-br xl:mx-10 from-gray-50 to-gray-100">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="flex items-center justify-center w-full mb-4">
          <DateRangePickerPopover value={dateRange} onChange={setDateRange} />
        </div>
        <div className="grid gap-6 mb-6">
          <ExpenseStats stats={statsData} dateRange={dateRange} />
          <div className="flex flex-col md:flex-row gap-2 ">
            <ExpenseLineChart data={chartData} />
            <CategoryBreakdown
              categories={categoryData}
              totalSpent={statsData?.totalSpent}
            />
          </div>
          <ExpenseList dateRange={dateRange} />
        </div>
      </main>
    </div>
  );
}
