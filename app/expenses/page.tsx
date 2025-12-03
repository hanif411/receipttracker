"use client";
import { useState } from "react";
import ExpenseHeader from "@/src/components/expenses/ExpenseHeader";
import ExpenseFilters from "@/src/components/expenses/ExpenseFilters";
import ExpenseTable from "@/src/components/expenses/ExpenseTable";
import ExpenseStats from "@/src/components/expenses/ExpenseStats";
import CategoryInsights from "@/src/components/expenses/CategoryInsights";

export default function ExpensesPage() {
  const [category, setCategory] = useState("All Categories");
  const [period, setPeriod] = useState("This Month");
  const [sortBy, setSortBy] = useState("Newest First");

  const [page, setPage] = useState(1);
  const pageSize = 20;
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <ExpenseHeader />

      <main className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="mb-6">
          <ExpenseStats />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 space-y-6">
            <ExpenseFilters
              category={category}
              setCategory={setCategory}
              period={period}
              setPeriod={setPeriod}
              sortBy={sortBy}
              setSortBy={setSortBy}
            />

            <ExpenseTable
              category={category}
              period={period}
              sortBy={sortBy}
              page={page}
              setPage={setPage}
              pageSize={pageSize}
            />
          </div>

          <div className="space-y-6">
            <CategoryInsights />
          </div>
        </div>
      </main>
    </div>
  );
}
