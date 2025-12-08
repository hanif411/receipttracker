"use client";
import { Input } from "@/src/components/ui/input";
import { DateRange } from "react-day-picker";
import DateRangePickerPopover from "../common/DateRangePickerPopover";

type Props = {
  search: string;
  setSearch: (v: string) => void;
  category: string;
  setCategory: (v: string) => void;
  dateRange: DateRange | undefined;
  setDateRange: (v: DateRange | undefined) => void;
  sortBy: string;
  setSortBy: (v: string) => void;
};

export default function ExpenseFiltersBar({
  search,
  setSearch,
  category,
  setCategory,
  dateRange,
  setDateRange,
  sortBy,
  setSortBy,
}: Props) {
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

  const sortOptions = ["Terbaru", "Terlama", "Termahal", "Termurah"];

  return (
    <div className="flex flex-col lg:flex-row w-full items-center justify-between gap-4">
      {/* LEFT: Search */}
      <Input
        placeholder="Cari Pengeluaran"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className=""
      />

      <div className="flex items-center gap-3 lg:w-auto">
        {/* Category Dropdown */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border rounded-md px-3 py-2 text-sm">
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

        {/* Sort By */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border rounded-md py-2 text-sm">
          {sortOptions.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>

        {/* Date Range Picker */}
        <div className="">
          <DateRangePickerPopover value={dateRange} onChange={setDateRange} />
        </div>
      </div>
    </div>
  );
}
