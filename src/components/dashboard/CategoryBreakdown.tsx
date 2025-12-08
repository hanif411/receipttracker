// src/components/dashboard/CategoryBreakdown.tsx (Kode Perbaikan)

// Hapus import yang tidak perlu karena data datang dari props
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardContent } from "@/src/components/ui/card";
// Hapus import supabase, useEffect, useState, getDashboardStats

// Definisikan tipe untuk Category yang diterima dari DashboardPage
type CategoryItem = {
  category_name: string;
  total_spent: number; // Harus total_spent, bukan persentase
  category_color: string;
};

type Props = {
  categories?: CategoryItem[]; // Data kategori dari RPC/DashboardPage
  totalSpent?: number; // Total pengeluaran dari Stats Data
};

// Pastikan komponen ini tidak asinkron
export default function CategoryBreakdown({
  categories = [],
  totalSpent = 0,
}: Props) {
  // Hitung data chart (persentase) saat ini
  const chartData = categories.map((c: CategoryItem) => ({
    name: c.category_name,
    color: c.category_color,
    // Hitung persentase berdasarkan totalSpent dari props
    value:
      totalSpent === 0
        ? 0
        : Number(((c.total_spent / totalSpent) * 100).toFixed(2)),
  }));

  // Data label untuk ditampilkan di header
  // Karena CategoryBreakdown tidak tahu range-nya, kita tidak bisa menampilkan "This Month"
  // Lebih baik tampilkan total item atau biarkan DashboardPage yang mengurus label waktu.

  // NOTE: Anda bisa menambahkan `dateRange` sebagai prop jika ingin label waktu di sini.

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
      {" "}
      {/* Tambahkan flex-1 agar layout DashboardPage rapi */}
      <CardContent className="p-6">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Category Breakdown
          </h3>
          {/* Hapus "This Month" karena datanya dinamis sesuai dateRange */}
          {/* <h4 className="text-xl font-semibold text-gray-900 mb-2">This Period</h4> */}
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-2">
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
                    // Pastikan entry.color valid
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value: number, name: string, props: any) => {
                    // Cari total_spent asli dari categoryData
                    const originalCategory = categories.find(
                      (c) => c.category_name === props.payload.name
                    );
                    const total = originalCategory
                      ? originalCategory.total_spent
                      : 0;

                    // Format angka (asumsi mata uang IDR atau sejenisnya)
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
