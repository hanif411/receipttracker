"use client";
import { useState } from "react";
import ExpenseTable from "@/src/components/expenses/ExpenseTable";
import ExpenseFiltersBar from "@/src/components/expenses/ExpenseFiltersBar";
import { DateRange } from "react-day-picker";
import DashboardHeader from "@/src/components/dashboard/DashboardHeader";

export default function ExpensesPage() {
  const [category, setCategory] = useState("All Categories");
  const [dateRange, setDateRange] = useState<DateRange>();
  const [sortBy, setSortBy] = useState("Newest First");
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);
  const pageSize = 20;
  return (
    <div className="min-h-screen bg-gradient-to-b xl:mx-10 from-gray-50 to-white">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="lg:col-span-3 space-y-6">
          <ExpenseFiltersBar
            search={search}
            setSearch={setSearch}
            category={category}
            setCategory={setCategory}
            dateRange={dateRange}
            setDateRange={setDateRange}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />

          <ExpenseTable
            category={category}
            search={search}
            dateRange={dateRange}
            sortBy={sortBy}
            page={page}
            setPage={setPage}
            pageSize={pageSize}
          />
        </div>
      </main>
    </div>
  );
}
