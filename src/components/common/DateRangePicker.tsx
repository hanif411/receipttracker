// src/components/common/DateRangePicker.tsx (REVISI FINAL)
"use client";

import { useState } from "react";
import { DateRange } from "react-day-picker";
import {
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  startOfYear,
  endOfYear,
  subMonths,
  addMonths,
  subYears,
  addYears,
  format,
} from "date-fns";
import { id } from "date-fns/locale";
import { Calendar } from "@/src/components/ui/calendar";
import { Button } from "@/src/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Helper function for classNames
function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

type Props = {
  value?: DateRange;
  onChange: (range: DateRange | undefined) => void;
  onClose: () => void;
};

export default function DateRangePicker({ value, onChange, onClose }: Props) {
  const [tab, setTab] = useState<"custom" | "month" | "year">("custom");
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const [currentYearRange, setCurrentYearRange] = useState<Date>(new Date()); // setRange memanggil onChange (untuk update parent state) DAN onClose (untuk menutup popover)

  const setRange = (from: Date, to: Date) => {
    onChange({ from, to });
  };

  const today = new Date();
  const currentYear = today.getFullYear(); // Preset handlers

  const presets = {
    mingguIni: () => {
      const from = startOfWeek(today, { weekStartsOn: 1 });
      const to = endOfWeek(today, { weekStartsOn: 1 });
      setRange(from, to);
    },
    bulanIni: () => {
      const from = startOfMonth(today);
      const to = endOfMonth(today);
      setRange(from, to);
    },
    tahunIni: () => {
      const from = startOfYear(today);
      const to = endOfYear(today);
      setRange(from, to);
    },
    hariIni: () => setRange(today, today),
    semua: () => {
      onChange(undefined);
    },
    "7hari": () => {
      const from = new Date();
      from.setDate(today.getDate() - 6);
      setRange(from, today);
    },
    "30hari": () => {
      const from = new Date();
      from.setDate(today.getDate() - 29);
      setRange(from, today);
    },
    "90hari": () => {
      const from = new Date();
      from.setDate(today.getDate() - 89);
      setRange(from, today);
    },
    "12bulan": () => {
      const from = new Date();
      from.setFullYear(today.getFullYear() - 1);
      from.setDate(today.getDate() + 1);
      setRange(from, today);
    },
  }; // Month selection

  const handleMonthSelect = (monthIndex: number) => {
    const from = startOfMonth(
      new Date(currentMonth.getFullYear(), monthIndex, 1)
    );
    const to = endOfMonth(from);
    setRange(from, to);
  }; // Year selection

  const handleYearSelect = (year: number) => {
    const from = startOfYear(new Date(year, 0, 1));
    const to = endOfYear(new Date(year, 11, 31));
    setRange(from, to);
  }; // ... (Year and Month navigation functions tetap sama)

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentMonth((prev) =>
      direction === "prev" ? subMonths(prev, 1) : addMonths(prev, 1)
    );
  };

  const navigateYearRange = (direction: "prev" | "next") => {
    setCurrentYearRange((prev) =>
      direction === "prev" ? subYears(prev, 10) : addYears(prev, 10)
    );
  };

  // Get current displayed year range
  const getYearRange = () => {
    const startYear = Math.floor(currentYearRange.getFullYear() / 10) * 10;
    return `${startYear} – ${startYear + 9}`;
  };

  // Get years for current decade
  const getYearsForDecade = () => {
    const startYear = Math.floor(currentYearRange.getFullYear() / 10) * 10;
    return Array.from({ length: 10 }, (_, i) => startYear + i);
  };
  return (
    <div className="border rounded-lg p-4 bg-white shadow-lg">
            {/* Tabs */}     {" "}
      <div className="flex gap-1 mb-4 p-1 bg-gray-100 rounded-md">
        <Button
          variant={tab === "custom" ? "default" : "ghost"}
          size="sm"
          className="flex-1"
          onClick={() => setTab("custom")}>
          Rentang kustom
        </Button>
        <Button
          variant={tab === "month" ? "default" : "ghost"}
          size="sm"
          className="flex-1"
          onClick={() => setTab("month")}>
          Bulan
        </Button>
        <Button
          variant={tab === "year" ? "default" : "ghost"}
          size="sm"
          className="flex-1"
          onClick={() => setTab("year")}>
          Tahun
        </Button>
      </div>
            {/* CUSTOM RANGE (Calendar) */}     {" "}
      {tab === "custom" && (
        <div className="space-y-1">
          <Calendar
            mode="range"
            numberOfMonths={1}
            locale={id}
            selected={value}
            onSelect={onChange}
            weekStartsOn={1}
            className="rounded-md border"
          />
        </div>
      )}
      {/* ... (MONTH SELECTION dan YEAR SELECTION) ... */}
      {tab === "month" && (
        <div className="space-y-4">
          {/* Month Navigation */}
          <div className="flex items-center justify-between">
            <ChevronLeft
              className="h-4 w-4 text-gray-500 cursor-pointer"
              onClick={() => navigateMonth("prev")}
            />
            <div className="text-lg font-semibold">
              {format(currentMonth, "MMMM yyyy", { locale: id })}
            </div>
            <ChevronRight
              className="h-4 w-4 text-gray-500 cursor-pointer"
              onClick={() => navigateMonth("next")}
            />
          </div>

          {/* Month Grid - 3 kolom */}
          <div className="grid grid-cols-3 gap-2">
            {[
              "Jan",
              "Feb",
              "Mar",
              "Apr",
              "Mei",
              "Jun",
              "Jul",
              "Agt",
              "Sep",
              "Okt",
              "Nov",
              "Des",
            ].map((month, index) => {
              const isCurrentMonth =
                currentMonth.getMonth() === index &&
                currentMonth.getFullYear() === currentYear;
              const isSelected =
                value?.from?.getMonth() === index &&
                value?.from?.getFullYear() === currentMonth.getFullYear();

              return (
                <button
                  key={month}
                  onClick={() => handleMonthSelect(index)}
                  className={`h-10 rounded-md text-sm font-medium transition-colors ${
                    isSelected
                      ? "bg-blue-600 text-white"
                      : isCurrentMonth
                      ? "bg-blue-100 text-blue-700"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}>
                  {month}
                </button>
              );
            })}
          </div>
        </div>
      )}
      {tab === "year" && (
        <div className="space-y-4">
          {/* Year Navigation */}
          <div className="flex items-center justify-between">
            <ChevronLeft
              className="h-4 w-4 text-gray-500 cursor-pointer"
              onClick={() => navigateYearRange("prev")}
            />
            <div className="text-lg font-semibold">{getYearRange()}</div>
            <ChevronRight
              className="h-4 w-4 text-gray-500 cursor-pointer"
              onClick={() => navigateYearRange("next")}
            />
          </div>

          {/* Year Grid - 3 kolom */}
          <div className="grid grid-cols-3 gap-2">
            {getYearsForDecade().map((year) => {
              const isCurrentYear = year === currentYear;
              const isSelected = value?.from?.getFullYear() === year;

              return (
                <button
                  key={year}
                  onClick={() => handleYearSelect(year)}
                  className={`h-10 rounded-md text-sm font-medium transition-colors ${
                    isSelected
                      ? "bg-blue-600 text-white"
                      : isCurrentYear
                      ? "bg-blue-100 text-blue-700"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}>
                  {year}
                </button>
              );
            })}
          </div>
        </div>
      )}
      <div className="mt-6 pt-4 border-t">
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={presets.hariIni}
            className="text-xs h-8 justify-start">
            Hari ini
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={presets.mingguIni}
            className="text-xs h-8 justify-start">
            Minggu ini
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={presets.bulanIni}
            className="text-xs h-8 justify-start">
            Bulan ini
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={presets.tahunIni}
            className="text-xs h-8 justify-start">
            Tahun ini
          </Button>
        </div>
      </div>
    </div>
  );
}
