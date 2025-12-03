"use client";
import { Receipt, MoreVertical, TrendingUp, TrendingDown } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";
import { useEffect, useState } from "react";
import { createClient } from "@/src/lib/supabase/client";
import { formatRupiah } from "@/src/utils/formatRupiah";
import { formatDate } from "@/src/utils/formatDate";
import Link from "next/link";

const CATEGORY_CONFIG = {
  Food: {
    color: "bg-blue-100",
    textColor: "text-blue-700",
    icon: "🍔",
  },
  Transport: {
    color: "bg-green-100",
    textColor: "text-green-700",
    icon: "🚗",
  },
  Shopping: {
    color: "bg-purple-100",
    textColor: "text-purple-700",
    icon: "🛍️",
  },
  Health: {
    color: "bg-pink-100",
    textColor: "text-pink-700",
    icon: "🏥",
  },
  Entertainment: {
    color: "bg-yellow-100",
    textColor: "text-yellow-700",
    icon: "🎬",
  },
  Bills: {
    color: "bg-red-100",
    textColor: "text-red-700",
    icon: "💡",
  },
  Education: {
    color: "bg-indigo-100",
    textColor: "text-indigo-700",
    icon: "📚",
  },
  Groceries: {
    color: "bg-teal-100",
    textColor: "text-teal-700",
    icon: "🛒",
  },
  Others: {
    color: "bg-gray-100",
    textColor: "text-gray-700",
    icon: "📝",
  },
} as const;

export default function ExpenseList() {
  const [expenses, setExpenses] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const supabase = createClient();
  useEffect(() => {
    setLoading(true);
    const fetchExpenses = async () => {
      const { data, error } = await supabase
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
      console.log(JSON.stringify(data, null, 2));

      if (error) {
        console.error("Error fetching expenses:", error);
      } else {
        setExpenses(data as any[]);
      }

      setLoading(false);
    };

    fetchExpenses();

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
  }, [supabase]);

  if (loading) return <p className="p-4">Loading...</p>;

  return (
    <Card className="border-gray-200">
      <CardContent className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-gray-900">
            Recent Expenses
          </h3>
          <Button variant="outline" className="text-blue-600 border-blue-200">
            <Link href="/expenses">View All</Link>
          </Button>
        </div>

        <div className="space-y-4">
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
                className="group flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 hover:bg-gray-50 rounded-lg sm:rounded-xl transition-all duration-200 border border-transparent hover:border-gray-200">
                {/* Left Side - Merchant & Category */}
                <div className="flex items-start sm:items-center gap-3 sm:gap-4 w-full sm:w-auto mb-2 sm:mb-0">
                  <div
                    className={`h-10 w-10 sm:h-12 sm:w-12 rounded-lg sm:rounded-xl flex items-center justify-center ${categoryConfig.color} transition-transform group-hover:scale-105 flex-shrink-0`}>
                    <span className="text-lg sm:text-xl">
                      {categoryConfig.icon}
                    </span>
                  </div>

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

                <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-2 sm:gap-4">
                  <div className="text-right">
                    <p className="text-base sm:text-lg font-bold text-gray-900">
                      {displayAmount}
                    </p>
                  </div>

                  {/* Action Buttons - Hidden on mobile, shown on hover */}
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 sm:h-9 sm:w-9 opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      <Receipt className="h-3 w-3 sm:h-4 sm:w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 sm:h-9 sm:w-9 opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      <MoreVertical className="h-3 w-3 sm:h-4 sm:w-4" />
                    </Button>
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
