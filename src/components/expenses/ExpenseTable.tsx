"use client";
import { Receipt, Edit, Trash2, Eye, MoreVertical } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";
import { useEffect, useState, useCallback } from "react";
import { createClient } from "@/src/lib/supabase/client";
import { formatDate } from "@/src/utils/formatDate";
import { formatRupiah } from "@/src/utils/formatRupiah";
import Link from "next/link";
import { exportExpensesToExcel } from "@/src/utils/exportExpensesToExcel";
import { generatePDF } from "@/src/utils/generatePdf";
import { buildDateRange } from "@/src/utils/buildDateRange";
import { useExpenseActions } from "@/src/features/expenses/useExpenseActions";
import ConfirmDialog from "../common/ConfirmDialog";
import { toast } from "sonner";
import EditExpenseDialog from "@/src/features/expenses/EditExpenseDialog";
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
  category: string;
  search: string;
  dateRange: DateRange | undefined;
  page: number;
  setPage: any;
  pageSize: number;
  sortBy?: string;
};

export default function ExpenseTable({
  category,
  search,
  dateRange,
  page,
  setPage,
  pageSize,
  sortBy = "Newest First",
}: Props) {
  const [expenses, setExpenses] = useState<any[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const supabase = createClient();
  const { handleDelete } = useExpenseActions();

  const toIsoDate = (d?: Date) =>
    d ? d.toISOString().split("T")[0] : undefined;

  const fetchExpenses = useCallback(async () => {
    try {
      let categoryId: number | null = null;
      if (category && category !== "All Categories") {
        const { data: catRow, error: catErr } = await supabase
          .from("categories")
          .select("id")
          .eq("name", category)
          .maybeSingle();
        if (catErr) console.error("Category fetch error:", catErr);
        categoryId = catRow?.id ?? null;
      }

      let query = supabase.from("expenses").select(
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
      `,
        { count: "exact" }
      );

      if (categoryId) {
        query = query.eq("category_id", categoryId);
      }

      // date range filters
      if (isCompleteRange(dateRange)) {
        query = query
          .gte("date", toIsoDate(dateRange!.from)!)
          .lte("date", toIsoDate(dateRange!.to)!);
      }

      // sorting
      if (sortBy === "Terbaru")
        query = query.order("date", { ascending: false });
      else if (sortBy === "Terlama")
        query = query.order("date", { ascending: true });
      else if (sortBy === "Termahal")
        query = query.order("total_amount", { ascending: false });
      else if (sortBy === "Termurah")
        query = query.order("total_amount", { ascending: true });

      // search
      if (search && search.trim() !== "") {
        query = query.ilike("merchant_name", `%${search}%`);
      }

      const from = (page - 1) * pageSize;
      const to = from + pageSize - 1;
      query = query.range(from, to);

      const { data, error, count } = await query;
      if (error) {
        console.error("Fetch expenses error:", error);
        toast.error("Failed to load expenses");
        setExpenses([]);
        setTotalCount(0);
        return;
      }

      setExpenses(data ?? []);
      setTotalCount(count ?? 0);
    } catch (err) {
      console.error("Unexpected fetch error:", err);
      toast.error("Failed to load expenses");
      setExpenses([]);
      setTotalCount(0);
    }
  }, [category, dateRange, page, pageSize, search, sortBy, supabase]);

  const isCompleteRange = (range?: DateRange) => {
    return !!range?.from && !!range?.to;
  };

  useEffect(() => {
    if (dateRange?.from || dateRange?.to) {
      if (!isCompleteRange(dateRange)) return; // stop dulu, belum lengkap
    }
    fetchExpenses();
  }, [fetchExpenses, dateRange]);

  const totalPages = Math.ceil(totalCount / pageSize);

  return (
    <Card className="border-gray-200 shadow-sm overflow-hidden">
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-gray-50">
              <TableRow>
                <TableHead>Merchant</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {expenses.map((expense) => {
                const categoryName = expense.categories?.name;
                const categoryConfig =
                  CATEGORY_CONFIG[
                    categoryName as keyof typeof CATEGORY_CONFIG
                  ] || CATEGORY_CONFIG.Others;
                const formattedDate = formatDate(expense.date);
                const displayAmount = formatRupiah(expense.total_amount);
                return (
                  <TableRow key={expense.id} className="hover:bg-gray-50/50">
                    <TableCell>
                      <div>
                        <p className="font-medium text-gray-900">
                          {expense.merchant_name}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="">
                      <span
                        className={` items-center px-2 py-0.5 rounded-full text-xs font-medium ${categoryConfig.color} ${categoryConfig.textColor} `}>
                        {categoryName}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="font-bold text-gray-900">
                        {displayAmount}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-gray-900">{formattedDate}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 hover:bg-gray-100 inline-flex">
                          <Link href={`/expenses/${expense.id}`}>
                            <Eye className="h-4 w-4" />
                          </Link>
                        </Button>

                        <EditExpenseDialog
                          expense={expense}
                          onUpdated={() => fetchExpenses()}
                          trigger={
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 hover:bg-blue-50 hover:text-blue-600 inline-flex">
                              <Edit className="h-4 w-4" />
                            </Button>
                          }
                        />

                        <ConfirmDialog
                          title="Delete Expense?"
                          description="Are you sure you want to delete this expense? This action cannot be undone."
                          onConfirm={() =>
                            handleDelete(expense.id, () => {
                              toast.info("success delete");
                              fetchExpenses();
                            })
                          }
                          trigger={
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 hover:bg-red-50 hover:text-red-600 inline-flex">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          }
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 hover:bg-gray-100">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>

          <div className="flex flex-wrap gap-3 justify-end m-5">
            <Button
              onClick={() => exportExpensesToExcel(expenses)}
              className="gap-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white transition-all shadow-sm hover:shadow-md">
              <span className="">Excel</span>
            </Button>
            <Button
              onClick={() =>
                generatePDF(
                  expenses,
                  category,
                  dateRange as unknown as string,
                  sortBy
                )
              }
              className="gap-2 bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 text-white transition-all shadow-sm hover:shadow-md">
              <span className="">PDF</span>
            </Button>
          </div>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between p-4 border-t border-gray-200">
            <div className="text-sm text-gray-500">
              Showing page {page} of {totalPages} — total {totalCount}{" "}
              transactions
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="border-gray-300"
                onClick={() => setPage((p: number) => Math.max(1, p - 1))}
                disabled={page === 1}>
                Previous
              </Button>
              <span>
                {page} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                className="border-gray-300"
                onClick={() =>
                  setPage((p: number) => Math.min(totalPages, p + 1))
                }
                disabled={page === totalPages}>
                Next
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
