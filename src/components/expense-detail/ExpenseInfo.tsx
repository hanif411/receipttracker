// components/expense-detail/ExpenseInfo.tsx
import { Calendar, Tag, MapPin, FileText, ShoppingBag } from "lucide-react";
import { Card, CardContent } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { createClient } from "@/src/lib/supabase/client";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { ExpenseRecord } from "@/src/types/receipt-types";
import { formatRupiah } from "@/src/utils/formatRupiah";
import { formatDate } from "@/src/utils/formatDate";

interface ExpenseInfoProps {
  expenseId: string;
}

export default function ExpenseInfo({ expenseId }: ExpenseInfoProps) {
  const supabase = createClient();
  const [expense, setExpense] = useState<ExpenseRecord>();

  const getExpense = async () => {
    const { data, error } = await supabase
      .from("expenses")
      .select("*, categories(name, color), expense_items(*)")
      .eq("id", expenseId)
      .single();

    if (error) {
      toast.error("Failed to load expense");
      return;
    }

    setExpense(data);
  };

  useEffect(() => {
    getExpense();
  }, []);

  return (
    <Card className="border-gray-200 shadow-sm h-full hover:shadow-md transition-shadow duration-200">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">
            Expense Information
          </h3>
          <div className="text-sm font-medium px-3 py-1 bg-blue-50 text-blue-600 rounded-full">
            {expense?.categories?.name || "Uncategorized"}
          </div>
        </div>

        {/* Amount Display */}
        <div className="mb-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Amount</p>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl md:text-3xl font-bold text-gray-900">
                  {expense?.total_amount
                    ? formatRupiah(expense.total_amount)
                    : "Rp 0"}
                </span>
              </div>
            </div>
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
              <ShoppingBag className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DetailItem
              icon={<Calendar className="h-4 w-4 text-blue-500" />}
              label="Date & Time"
              value={expense?.date ? formatDate(expense.date) : "No date"}
            />
            <DetailItem
              icon={<MapPin className="h-4 w-4 text-green-500" />}
              label="Merchant"
              value={expense?.merchant_name || "Unknown Merchant"}
            />
          </div>

          {expense?.notes && (
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="h-4 w-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-700">Notes</span>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">
                {expense.notes}
              </p>
            </div>
          )}

          {/* Items Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-gray-900">Items Breakdown</h4>
              <Badge variant="outline" className="text-xs">
                {expense?.expense_items?.length || 0} items
              </Badge>
            </div>

            {expense?.expense_items?.length ? (
              <div className="space-y-3">
                {expense.expense_items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{item.name}</p>
                      <p className="text-sm text-gray-500 mt-1">
                        {item.quantity} × {formatRupiah(item.price)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">
                        {formatRupiah(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}

                {/* Total */}
                <div className="pt-3 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-900">Total</span>
                    <span className="text-xl font-bold text-gray-900">
                      {formatRupiah(expense.total_amount)}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 bg-gray-50 rounded-xl">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gray-200 flex items-center justify-center">
                  <ShoppingBag className="h-6 w-6 text-gray-400" />
                </div>
                <p className="text-gray-500">No items recorded</p>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function DetailItem({
  icon,
  label,
  value,
  subValue,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
  subValue?: string;
}) {
  return (
    <div className="space-y-1">
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-md bg-gray-100">{icon}</div>
        <span className="text-sm font-medium text-gray-600">{label}</span>
      </div>
      <div className="text-gray-900 font-medium text-sm md:text-base pl-9">
        {value}
      </div>
      {subValue && <div className="text-xs text-gray-500 pl-9">{subValue}</div>}
    </div>
  );
}
