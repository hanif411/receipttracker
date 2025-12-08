"use client";
import { Receipt, MoreVertical, TrendingUp, TrendingDown } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";
import { useEffect, useState } from "react";
import { createClient } from "@/src/lib/supabase/client";
import { formatRupiah } from "@/src/utils/formatRupiah";
import { formatDate } from "@/src/utils/formatDate";
import Link from "next/link";
import { DateRange } from "react-day-picker";

const CATEGORY_CONFIG = {
  Food: {
    color: "bg-blue-100",
    textColor: "text-blue-700",
  },
  Transport: {
    color: "bg-green-100",
    textColor: "text-green-700",
  },
  Shopping: {
    color: "bg-purple-100",
    textColor: "text-purple-700",
  },
  Health: {
    color: "bg-pink-100",
    textColor: "text-pink-700",
  },
  Entertainment: {
    color: "bg-yellow-100",
    textColor: "text-yellow-700",
  },
  Bills: {
    color: "bg-red-100",
    textColor: "text-red-700",
  },
  Education: {
    color: "bg-indigo-100",
    textColor: "text-indigo-700",
  },
  Groceries: {
    color: "bg-teal-100",
    textColor: "text-teal-700",
  },
  Others: {
    color: "bg-gray-100",
    textColor: "text-gray-700",
  },
} as const;

type Props = {
  dateRange?: DateRange;
};

export default function ExpenseList({ dateRange }: Props) {
  const [expenses, setExpenses] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const supabase = createClient();

  useEffect(() => {
    setLoading(true);
    const fetchExpenses = async () => {
      let query = supabase
        .from("expenses")
        .select(
          `
          id,
          merchant_name,
          total_amount,
          date,
          notes,
          category_id,
          categories (
            name
          )
          `
        )
        .order("date", { ascending: false })
        .limit(5);

      // --- LOGIC BARU untuk filter Date Range ---
      if (dateRange?.from && dateRange?.to) {
        query = query
          .gte("date", dateRange.from.toISOString().split("T")[0])
          .lte("date", dateRange.to.toISOString().split("T")[0]);
      }
      // ------------------------------------------

      const { data, error } = await query;
      // ... (logic error dan setExpenses sama)

      if (error) {
        console.error("Error fetching expenses:", error);
      } else {
        setExpenses(data as any[]);
      }

      setLoading(false);
    };

    fetchExpenses();

    // Hapus logic realtime subscription (atau tambahkan filter date range di situ)
    // Untuk mempermudah, kita fokus hanya pada fetch data.
    // Jika Anda ingin realtime, Anda perlu logic yang lebih kompleks.
    /*
    const channel = supabase
      .channel("expenses-change")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "expenses",
        },
        () => {
          fetchExpenses();
        }
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
    */
  }, [supabase, dateRange]);

  if (loading) return <p className="p-4">Loading...</p>;

  return (
    <Card className="border-gray-200">
      <CardContent className="p-4">
        <div className="flex justify-between items-center mb-5">
          <h3 className="text-xl font-semibold mr-2 text-gray-900">
            Recent Expenses
          </h3>
          <Button variant="outline" className="text-blue-600 border-blue-200">
            <Link href="/expenses">View All</Link>
          </Button>
        </div>

        <div className="space-y-2">
          {expenses.map((expense) => {
            const categoryName = expense.categories?.name || "Others";
            const categoryConfig =
              CATEGORY_CONFIG[categoryName as keyof typeof CATEGORY_CONFIG] ||
              CATEGORY_CONFIG.Others;
            const formattedDate = formatDate(expense.date);
            const displayAmount = formatRupiah(expense.total_amount);

            return (
              <div
                key={expense.id}
                className="group flex flex-col sm:flex-row sm:items-center justify-between p-1 sm:p-1 hover:bg-gray-50 rounded-lg sm:rounded-xl transition-all duration-200 border border-transparent hover:border-gray-200">
                <div className="flex items-start sm:items-center gap-1 sm:gap-2 w-full sm:w-auto mb-2 sm:mb-0">
                  <div className="flex-1 min-w-0">
                    <Link href={`/expenses/${expense.id}`}>
                      <h4 className="font-semibold text-gray-900 text-sm sm:text-base truncate">
                        {expense.merchant_name}
                      </h4>
                    </Link>

                    <div className="flex flex-wrap items-center gap-1 sm:gap-2 mt-1">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${categoryConfig.color} ${categoryConfig.textColor}`}>
                        {categoryName}
                      </span>
                      <span className="text-xs sm:text-sm text-gray-500">
                        {formattedDate}
                      </span>
                      {expense.notes && (
                        <>
                          <span className="hidden sm:inline text-xs text-gray-400">
                            •
                          </span>
                          <span className="hidden sm:inline text-xs text-gray-500 truncate max-w-[80px]">
                            {expense.notes}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-1 sm:gap-2">
                  <div className="text-right">
                    <p className="text-base sm:text-lg font-bold text-gray-900">
                      {displayAmount}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
