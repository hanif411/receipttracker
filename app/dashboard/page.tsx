"use client";
import DashboardHeader from "@/src/components/dashboard/DashboardHeader";
import ExpenseList from "@/src/components/dashboard/ExpenseList";
import CategoryBreakdown from "@/src/components/dashboard/CategoryBreakdown";
import DateRangePickerPopover from "@/src/components/common/DateRangePickerPopover";
import { useEffect, useState, useCallback } from "react"; // Tambahkan useCallback
import { DateRange } from "react-day-picker";
import ExpenseStats from "@/src/components/expenses/ExpenseStats";
import { createClient } from "@/src/lib/supabase/client";
import { groupByMonth } from "@/src/utils/GroupTotalByMonth";
import ExpenseLineChart from "@/src/components/dashboard/ExpenseLineChart";
import { getDashboardStats } from "@/src/features/dashboard/dashboard";

// Hapus kata kunci 'async' di sini!
export default function DashboardPage() {
  // 1. Definisikan semua Hooks di awal fungsi
  const [dateRange, setDateRange] = useState<DateRange>();
  const [chartData, setChartData] = useState<any[]>([]);
  const [statsData, setStatsData] = useState<any>(null);
  const [categoryData, setCategoryData] = useState<any[]>([]);

  const supabase = createClient();
  const [userId, setUserId] = useState<string | null>(null);

  // --- Functions (Gunakan useCallback agar tidak dibuat ulang) ---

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

  // Fungsi untuk Fetch Stats dan Category Data
  const fetchDataForDashboard = useCallback(
    async (from?: Date, to?: Date) => {
      if (!userId) return; // Pastikan User ID sudah ada

      // A. Fetch Stats Data (menggunakan fungsi yang sudah dimodifikasi)
      const statsResult = await getDashboardStats(userId, {
        from,
        to,
      } as DateRange);
      setStatsData(statsResult);

      // B. Fetch Category Data (memanggil RPC langsung)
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
        // Ambil data kategori dari RPC
        setCategoryData(categories || []);
        // Catatan: Total Spent sudah ada di statsResult, jadi tidak perlu dihitung ulang di sini
      }
    },
    [supabase, userId]
  ); // Tambahkan userId sebagai dependency

  // ----------------------------------------------------------------------
  // 2. useEffect untuk Mendapatkan User ID (Hanya sekali saat mount)
  // ----------------------------------------------------------------------
  useEffect(() => {
    const loadUser = async () => {
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        setUserId(data.user.id);
      }
    };
    loadUser();
  }, [supabase]);

  // 3. useEffect untuk Memuat Data Dashboard (Tergantung pada dateRange atau userId)
  useEffect(() => {
    // Pastikan userId sudah dimuat sebelum memuat data
    if (!userId) return;

    const loadData = async () => {
      try {
        // 1. Line Chart
        const rows = await fetchExpenseForChart(dateRange?.from, dateRange?.to);
        const grouped = groupByMonth(rows || []);
        setChartData(grouped);

        // 2. Stats & Category
        await fetchDataForDashboard(dateRange?.from, dateRange?.to);
      } catch (err) {
        console.error(err);
      }
    };

    loadData();
    // Dependency: dateRange, dan fungsi callback yang dijamin stabil oleh useCallback
  }, [dateRange, userId, fetchExpenseForChart, fetchDataForDashboard]);
  // ----------------------------------------------------------------------

  // Loading State Awal (jika user belum dimuat)
  if (!userId) {
    return <p className="text-center p-8">Loading user data...</p>;
  }

  // HAPUS SEMUA LOGIC 'await' dan 'if (!data.user) return;' di tubuh fungsi
  // karena sudah dipindahkan ke useEffect.

  return (
    <div className="min-h-screen bg-gradient-to-br xl:mx-10 from-gray-50 to-gray-100">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="flex items-center justify-center w-full mb-4">
          <DateRangePickerPopover value={dateRange} onChange={setDateRange} />
        </div>
        <div className="grid gap-6 mb-6">
          {/* Pastikan CategoryBreakdown menerima props yang benar (statsData?.totalSpent) */}
          <ExpenseStats stats={statsData} dateRange={dateRange} />
          <div className="flex flex-col md:flex-row gap-2 ">
            <ExpenseLineChart data={chartData} />
            <CategoryBreakdown
              categories={categoryData}
              totalSpent={statsData?.totalSpent}
            />
            {/* <ExpenseList dateRange={dateRange} /> */}
          </div>
        </div>
      </main>
    </div>
  );
}
