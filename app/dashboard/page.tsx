// app/dashboard/page.tsx
"use client";
import DashboardHeader from "@/src/components/dashboard/DashboardHeader";
import ExpenseOverview from "@/src/components/dashboard/ExpenseOverview";
import ExpenseList from "@/src/components/dashboard/ExpenseList";
import CategoryBreakdown from "@/src/components/dashboard/CategoryBreakdown";
import QuickActions from "@/src/components/dashboard/QuickActions";
import MonthlySummary from "@/src/components/dashboard/MonthlySummary";
import { Card, CardContent } from "@/src/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/src/components/ui/tabs";
import SpendingByCategory from "@/src/components/dashboard/SpendingByCategory";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2 space-y-6">
            <ExpenseOverview />

            <Tabs defaultValue="expenses" className="w-full">
              <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="expenses">Recent Expenses</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
              </TabsList>
              <TabsContent value="expenses" className="mt-4">
                <ExpenseList />
              </TabsContent>
              <TabsContent value="analytics" className="mt-4">
                <CategoryBreakdown />
              </TabsContent>
            </Tabs>
          </div>

          <div className="space-y-6">
            <QuickActions />
            <MonthlySummary />
            <SpendingByCategory />
          </div>
        </div>
      </main>
    </div>
  );
}
