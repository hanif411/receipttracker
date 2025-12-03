// components/expenses/ExpenseFilters.tsx
import { Calendar, Tag, User } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";

type ExpenseFiltersProps = {
  category: string;
  setCategory: (value: string) => void;
  period: string;
  setPeriod: (value: string) => void;
  sortBy: string;
  setSortBy: (value: string) => void;
};

export default function ExpenseFilters({
  category,
  setCategory,
  period,
  setPeriod,
  sortBy,
  setSortBy,
}: ExpenseFiltersProps) {
  const categories = [
    "All Categories",
    "Food",
    "Transport",
    "Shopping",
    "Health",
    "Entertainment",
    "Bills",
    "Education",
    "Groceries",
    "Others",
  ];

  const periods = ["Today", "This Month", "Last Month", "All Period"];

  return (
    <Card className="border-gray-200 shadow-sm">
      <CardContent className="p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Category Filter */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Tag className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">
                Category
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((item) => {
                const isActive = category === item;
                const btnClass = isActive
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                  : "border-gray-300 hover:bg-gray-50";
                const variant = isActive ? "default" : "outline";
                return (
                  <Button
                    key={item}
                    variant={variant}
                    size="sm"
                    onClick={() => setCategory(item)}
                    className={btnClass}>
                    {item}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Period Filter */}
          <div className="lg:w-64">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Period</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {periods.map((item) => {
                const isActive = period === item;
                const btnClass = isActive
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                  : "border-gray-300 hover:bg-gray-50";
                const variant = isActive ? "default" : "outline";
                return (
                  <Button
                    key={item}
                    variant={variant}
                    size="sm"
                    onClick={() => setPeriod(item)}
                    className={btnClass}>
                    {item}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Sort Filter */}
          <div className="lg:w-48">
            <div className="flex items-center gap-2 mb-2">
              <User className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Sort By</span>
            </div>
            <select
              className="w-full h-9 px-3 rounded-md border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
              }}>
              <option>Newest First</option>
              <option>Oldest First</option>
              <option>Amount: High to Low</option>
              <option>Amount: Low to High</option>
            </select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
