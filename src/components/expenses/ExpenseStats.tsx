"use client";
import { TrendingUp, TrendingDown, DollarSign, CreditCard } from "lucide-react";
import { Card, CardContent } from "@/src/components/ui/card";
import { formatRupiah } from "@/src/utils/formatRupiah";
import { DateRange } from "react-day-picker"; // Import DateRange

// Definisikan tipe props yang akan diterima
type ExpenseStatsProps = {
  stats: {
    totalSpent: number;
    avgDaily: number;
    totalTransactions: number;
    highestCategory: { name: string } | null;
  } | null;
  // dateRange diterima tapi tidak digunakan di sini, hanya untuk konsistensi
  dateRange?: DateRange;
};

// Ubah fungsi menjadi menerima props `stats`
export default function ExpenseStats({ stats }: ExpenseStatsProps) {
  // HAPUS SEMUA LOGIC useEffect dan useState LAMA

  if (!stats)
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Tampilkan Placeholder atau Loading State */}
        <Card>
          <CardContent className="p-5">Loading Stats...</CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">Loading Stats...</CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">Loading Stats...</CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">Loading Stats...</CardContent>
        </Card>
      </div>
    );

  // Karena `stats` sudah pasti ada (jika tidak, return null), kita bisa destructure
  const { totalSpent, avgDaily, totalTransactions, highestCategory } = stats;

  const cards = [
    {
      title: "Total Spent", // Ubah label agar lebih dinamis, bukan "This Month"
      value: formatRupiah(totalSpent),
      icon: DollarSign,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Average Daily",
      value: formatRupiah(avgDaily),
      icon: TrendingUp,
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Transactions",
      value: totalTransactions,
      icon: CreditCard,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Highest Category",
      value: highestCategory?.name ?? "-",
      icon: TrendingDown,
      color: "from-orange-500 to-red-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((stat) => (
        <Card
          key={stat.title}
          className="border-gray-200 shadow-sm overflow-hidden">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color}`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900 mt-4">
              {stat.value}
            </p>
            <p className="text-gray-500 text-sm mt-1">{stat.title}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
